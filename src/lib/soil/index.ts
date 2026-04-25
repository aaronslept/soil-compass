import type { Crop, MetricKey, Range, Readings, Scenario } from "@/data/types";
import { actions } from "@/data/actions";
import type { ActionItem } from "@/data/types";

export const METRIC_ORDER: MetricKey[] = [
  "ph",
  "nitrogen",
  "moisture",
  "drainage",
  "organicMatter",
  "conductivity",
  "temperature",
  "co2",
];

export const METRIC_LABELS: Record<MetricKey, string> = {
  ph: "pH",
  nitrogen: "Nitrogen",
  moisture: "Moisture",
  drainage: "Drainage",
  organicMatter: "Organic matter",
  conductivity: "Conductivity",
  temperature: "Temperature",
  co2: "CO₂ activity",
};

export const METRIC_UNITS: Record<MetricKey, string> = {
  ph: "",
  nitrogen: "ppm",
  moisture: "%",
  drainage: "%",
  organicMatter: "%",
  conductivity: "dS/m",
  temperature: "°C",
  co2: "µmol/m²/s",
};

export const METRIC_DESCRIPTIONS: Record<MetricKey, string> = {
  ph: "Acidity/alkalinity scale (0–14). Most crops prefer 6–7. Too high or low locks out nutrients.",
  nitrogen: "Primary growth nutrient. Low nitrogen stunts growth; excess can burn roots.",
  moisture: "Percentage of water in the soil. Affects root oxygen and nutrient transport.",
  drainage: "How quickly water moves through. Poor drainage causes root suffocation.",
  organicMatter: "Decomposed plant/animal material. Powers microbial life and water retention.",
  conductivity: "Dissolved salt concentration. High levels stress roots and reduce water uptake.",
  temperature: "Soil warmth drives microbial activity. Most biology activates between 15–28 °C.",
  co2: "CO₂ released by soil microbes — a direct measure of biological activity.",
};

const clamp = (n: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, n));

/* -------------------- SBAI -------------------- */
// Soil Biological Age Index (0-100). Higher = more biologically vibrant.
export function computeSBAI(r: Readings): number {
  const tempScore = bell(r.temperature, 18, 26, 8);     // ideal 18-26C
  const moistureScore = bell(r.moisture, 22, 38, 18);
  const co2Score = clamp((r.co2 / 5) * 100);            // 5 µmol = 100
  const omScore = clamp((r.organicMatter / 6) * 100);   // 6% = 100
  const drainageScore = bell(r.drainage, 50, 80, 30);
  const ecScore = bell(r.conductivity, 0.7, 1.6, 0.9);

  const score =
    tempScore * 0.18 +
    moistureScore * 0.18 +
    co2Score * 0.22 +
    omScore * 0.22 +
    drainageScore * 0.1 +
    ecScore * 0.1;

  return Math.round(clamp(score));
}

// 100 inside [lo,hi], decays beyond span
function bell(v: number, lo: number, hi: number, span: number): number {
  if (v >= lo && v <= hi) return 100;
  const dist = v < lo ? lo - v : v - hi;
  return clamp(100 - (dist / span) * 100);
}

/* -------------------- 30-day trend -------------------- */
export type TrendVerdict = "improving" | "stable" | "declining";

export function computeTrend(history: Scenario["history"]): {
  verdict: TrendVerdict;
  co2Slope: number;
  moistureSlope: number;
  rationale: string;
} {
  const co2Slope = linearSlope(history.map((h) => h.co2));
  const moistureSlope = linearSlope(history.map((h) => h.moisture));
  const composite = co2Slope * 4 + moistureSlope * 0.2; // weight CO2 heavier

  let verdict: TrendVerdict;
  let rationale: string;

  if (composite > 0.4) {
    verdict = "improving";
    rationale = "CO₂ respiration is climbing — biology is waking up.";
  } else if (composite < -0.4) {
    verdict = "declining";
    rationale = "Respiration and moisture are drifting down. Biology is losing momentum.";
  } else {
    verdict = "stable";
    rationale = "Biological activity is holding steady over the last 30 days.";
  }

  return { verdict, co2Slope, moistureSlope, rationale };
}

function linearSlope(ys: number[]): number {
  const n = ys.length;
  const xs = ys.map((_, i) => i);
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - meanX) * (ys[i] - meanY);
    den += (xs[i] - meanX) ** 2;
  }
  return den === 0 ? 0 : num / den;
}

/* -------------------- Gap analysis -------------------- */
export type GapStatus = "ready" | "below" | "above";
export interface Gap {
  metric: MetricKey;
  current: number;
  range: Range;
  status: GapStatus;
  /** 0..100 progress score — 100 means in-range and centered */
  score: number;
  /** absolute distance from nearest edge (0 if in range) */
  distance: number;
}

export function computeGaps(readings: Readings, crop: Crop): Gap[] {
  return METRIC_ORDER.map((metric) => {
    const range = crop.targets[metric];
    const v = readings[metric];
    let status: GapStatus;
    let distance = 0;
    if (v < range.min) {
      status = "below";
      distance = range.min - v;
    } else if (v > range.max) {
      status = "above";
      distance = v - range.max;
    } else {
      status = "ready";
    }
    const span = range.max - range.min || 1;
    const score =
      status === "ready"
        ? 100 - (Math.abs(v - (range.min + range.max) / 2) / (span / 2)) * 10 // small dock for off-center
        : clamp(100 - (distance / span) * 100, 0, 90);
    return { metric, current: v, range, status, score: Math.round(clamp(score)), distance };
  });
}

/* -------------------- Primary constraint -------------------- */
export function findPrimaryConstraint(gaps: Gap[], crop: Crop): Gap | null {
  const offTarget = gaps.filter((g) => g.status !== "ready");
  if (offTarget.length === 0) return null;
  return offTarget
    .map((g) => ({
      g,
      severity: (1 - g.score / 100) * (crop.sensitivity[g.metric] ?? 0.5),
    }))
    .sort((a, b) => b.severity - a.severity)[0].g;
}

/* -------------------- Readiness, Yield, Risk, Decision -------------------- */
export interface Outcome {
  readiness: number;
  yieldIndex: number;
  risk: "Low" | "Moderate" | "High";
  decision: "Plant on schedule" | "Prepare aggressively" | "Delay planting";
  reasons: string[];
  primary: Gap | null;
}

export function computeOutcome(
  readings: Readings,
  crop: Crop,
  daysAvailable: number,
  history: Scenario["history"],
): Outcome {
  const gaps = computeGaps(readings, crop);
  const trend = computeTrend(history);
  const primary = findPrimaryConstraint(gaps, crop);

  // Weighted gap score by crop sensitivity
  let weightSum = 0;
  let weightedScore = 0;
  for (const g of gaps) {
    const w = crop.sensitivity[g.metric] ?? 0.4;
    weightSum += w;
    weightedScore += g.score * w;
  }
  const baseGapScore = weightSum ? weightedScore / weightSum : 70;

  // Time factor — more days = better (capped at 1)
  const timeFactor = clamp((daysAvailable / crop.idealPrepDays) * 100, 30, 110) / 100;

  // Trend modifier
  const trendBoost =
    trend.verdict === "improving" ? 6 : trend.verdict === "declining" ? -8 : 0;

  const readiness = Math.round(clamp(baseGapScore * timeFactor + trendBoost));

  const yieldIndex = Math.round(clamp(60 + (readiness - 50) * 0.9 + trendBoost * 0.5, 40, 140));

  const risk: Outcome["risk"] =
    readiness >= 75 ? "Low" : readiness >= 55 ? "Moderate" : "High";

  const decision: Outcome["decision"] =
    risk === "Low"
      ? "Plant on schedule"
      : risk === "Moderate"
      ? "Prepare aggressively"
      : "Delay planting";

  const reasons: string[] = [];
  if (primary) {
    reasons.push(
      `${METRIC_LABELS[primary.metric]} is the binding constraint (${primary.status === "below" ? "below" : "above"} target).`,
    );
  }
  if (trend.verdict === "declining") reasons.push("Biological trend is declining over the last 30 days.");
  if (trend.verdict === "improving") reasons.push("Biology is trending up — momentum is on your side.");
  if (daysAvailable < crop.idealPrepDays * 0.6)
    reasons.push(`Only ${daysAvailable} days available — ideal prep window is ~${crop.idealPrepDays} days.`);
  const offByALot = gaps.filter((g) => g.score < 50 && g.status !== "ready");
  for (const g of offByALot.slice(0, 2)) {
    reasons.push(`${METRIC_LABELS[g.metric]} is ${g.status} target by a wide margin.`);
  }
  if (reasons.length === 0) reasons.push("All major metrics within crop tolerance.");

  return { readiness, yieldIndex, risk, decision, reasons, primary };
}

/* -------------------- Counterfactuals -------------------- */
export interface CounterfactualScenario {
  id: "do-nothing" | "fix-top" | "full-plan";
  label: string;
  outcome: Outcome;
  explanation: string;
}

export function computeCounterfactuals(
  readings: Readings,
  crop: Crop,
  daysAvailable: number,
  history: Scenario["history"],
): CounterfactualScenario[] {
  const baseline = computeOutcome(readings, crop, daysAvailable, history);

  // Fix top constraint: snap primary metric to mid-range
  const fixedTop = { ...readings };
  if (baseline.primary) {
    const r = baseline.primary.range;
    fixedTop[baseline.primary.metric] = (r.min + r.max) / 2;
  }
  const fixedTopOutcome = computeOutcome(fixedTop, crop, daysAvailable, history);

  // Full plan: snap ALL off-target metrics to mid-range AND nudge biology up
  const fixedAll: Readings = { ...readings };
  const allGaps = computeGaps(readings, crop);
  for (const g of allGaps) {
    if (g.status !== "ready") {
      fixedAll[g.metric] = (g.range.min + g.range.max) / 2;
    }
  }
  // Improve biology a notch
  fixedAll.co2 = Math.max(fixedAll.co2, 4);
  fixedAll.organicMatter = Math.max(fixedAll.organicMatter, 4);
  // Improving trend if we follow the plan
  const improvedHistory = history.map((h, i) => ({
    ...h,
    co2: h.co2 + (i / history.length) * 1.2,
  }));
  const fullOutcome = computeOutcome(fixedAll, crop, daysAvailable, improvedHistory);

  return [
    {
      id: "do-nothing",
      label: "Do nothing",
      outcome: baseline,
      explanation: "Plant as-is. Existing constraints carry into the season.",
    },
    {
      id: "fix-top",
      label: "Fix top constraint",
      outcome: fixedTopOutcome,
      explanation: baseline.primary
        ? `Address ${METRIC_LABELS[baseline.primary.metric].toLowerCase()} only.`
        : "Already in good shape — small tune-up.",
    },
    {
      id: "full-plan",
      label: "Follow full plan",
      outcome: fullOutcome,
      explanation: "All off-target metrics corrected and biology stabilized.",
    },
  ];
}

/* -------------------- Missed-window alert -------------------- */
export function missedWindowAlert(
  primary: Gap | null,
  daysAvailable: number,
  crop: Crop,
): string | null {
  if (!primary) return null;
  const sensitivity = crop.sensitivity[primary.metric] ?? 0.5;
  if (sensitivity < 0.6 || primary.score >= 60) return null;
  const buffer = Math.max(7, Math.round(crop.idealPrepDays * 0.55));
  if (daysAvailable > buffer) return null;
  const remaining = Math.max(0, daysAvailable - Math.round(buffer * 0.5));
  return `You have about ${remaining} days before ${METRIC_LABELS[primary.metric].toLowerCase()} becomes the dominant planting-window risk for ${crop.name.toLowerCase()}.`;
}

/* -------------------- ROI ranking -------------------- */
export interface RankedAction extends ActionItem {
  midCost: number;
  roi: number;
}

export function rankActions(gaps: Gap[], crop: Crop): RankedAction[] {
  const offTarget = new Set(gaps.filter((g) => g.status !== "ready").map((g) => g.metric));
  const trendBased = true; // always include biology actions

  return actions
    .filter(
      (a) =>
        a.constraint === "biology"
          ? trendBased
          : offTarget.has(a.constraint as MetricKey),
    )
    .map((a) => {
      const sensitivity =
        a.constraint === "biology" ? 0.7 : crop.sensitivity[a.constraint as MetricKey] ?? 0.5;
      const midCost = (a.costMin + a.costMax) / 2;
      const adjustedGain = a.yieldGain * (0.6 + sensitivity * 0.6);
      return { ...a, midCost, roi: adjustedGain / midCost };
    })
    .sort((a, b) => b.roi - a.roi);
}

/* -------------------- Week-by-week plan -------------------- */
export interface PlanStep {
  week: number;
  phase: string;
  action: string;
  metric: MetricKey | "biology" | "decision";
  impact: string;
}

export function generatePlan(
  gaps: Gap[],
  crop: Crop,
  daysAvailable: number,
  trend: TrendVerdict,
): PlanStep[] {
  const totalWeeks = Math.max(2, Math.min(8, Math.ceil(daysAvailable / 7)));
  const offTarget = gaps.filter((g) => g.status !== "ready").sort((a, b) => a.score - b.score);
  const steps: PlanStep[] = [];

  steps.push({
    week: 1,
    phase: "Baseline",
    action: "Confirm readings with a second sample from a different corner of the plot.",
    metric: "decision",
    impact: "Eliminates measurement error before any spending.",
  });

  let week = 2;
  for (const g of offTarget.slice(0, 2)) {
    if (week >= totalWeeks - 1) break;
    steps.push({
      week,
      phase: "Fix gaps",
      action: `Correct ${METRIC_LABELS[g.metric].toLowerCase()} — currently ${g.status} target (${g.current.toFixed(1)} vs ${g.range.min}–${g.range.max} ${g.range.unit}).`,
      metric: g.metric,
      impact: `Closes the largest gap by ${Math.max(8, Math.round((100 - g.score) / 5))} points of readiness.`,
    });
    week++;
  }

  if (week < totalWeeks - 1) {
    steps.push({
      week,
      phase: "Stabilize biology",
      action:
        trend === "declining"
          ? "Apply microbial inoculant + 1\" compost topdress to reverse declining biology."
          : "Light compost topdress to keep biology trending up.",
      metric: "biology",
      impact: "Lifts SBAI by 5–10 points over 10–14 days.",
    });
    week++;
  }

  if (week < totalWeeks) {
    steps.push({
      week,
      phase: "Midpoint retest",
      action: "Re-measure pH, nitrogen, and moisture. Adjust amendments if drift detected.",
      metric: "decision",
      impact: "Catches under- or over-correction before planting.",
    });
    week++;
  }

  steps.push({
    week: totalWeeks,
    phase: "Pre-plant check",
    action: "Final readings + go/no-go decision against crop targets.",
    metric: "decision",
    impact: "Locks in the planting decision with current data.",
  });

  return steps;
}
