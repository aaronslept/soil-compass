import { useEffect, useMemo, useState, useCallback } from "react";
import { scenarios, scenarioById } from "@/data/scenarios";
import { crops, cropById } from "@/data/crops";
import type { Readings } from "@/data/types";
import {
  computeOutcome,
  computeSBAI,
  computeTrend,
  computeGaps,
  computeCounterfactuals,
  rankActions,
  generatePlan,
  missedWindowAlert,
} from "@/lib/soil";

export function useSoilState() {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [cropId, setCropId] = useState(crops[0].id);
  const [days, setDays] = useState(30);
  const [readings, setReadings] = useState<Readings>(scenarios[0].readings);
  const [scanResult, setScanResult] = useState<{
    soilType: string;
    organicMatter: number;
    drainage: number;
    ph: number;
    confidence: number;
  } | null>(null);

  // Hydrate readings from scenario when scenario changes
  useEffect(() => {
    const s = scenarioById(scenarioId);
    setReadings(s.readings);
    setScanResult(null);
  }, [scenarioId]);

  const scenario = scenarioById(scenarioId);
  const crop = cropById(cropId);

  const sbai = useMemo(() => computeSBAI(readings), [readings]);
  const trend = useMemo(() => computeTrend(scenario.history), [scenario.history]);
  const gaps = useMemo(() => computeGaps(readings, crop), [readings, crop]);
  const outcome = useMemo(
    () => computeOutcome(readings, crop, days, scenario.history),
    [readings, crop, days, scenario.history],
  );
  const counterfactuals = useMemo(
    () => computeCounterfactuals(readings, crop, days, scenario.history),
    [readings, crop, days, scenario.history],
  );
  const ranked = useMemo(() => rankActions(gaps, crop), [gaps, crop]);
  const plan = useMemo(
    () => generatePlan(gaps, crop, days, trend.verdict),
    [gaps, crop, days, trend.verdict],
  );
  const alert = useMemo(
    () => missedWindowAlert(outcome.primary, days, crop),
    [outcome.primary, days, crop],
  );

  const updateReading = useCallback(
    (key: keyof Readings, value: number) =>
      setReadings((r) => ({ ...r, [key]: value })),
    [],
  );

  const simulateScan = useCallback(() => {
    // Generate a "camera scan" estimate near the current scenario
    const noise = (n: number, amt: number) => +(n + (Math.random() - 0.5) * amt).toFixed(2);
    const result = {
      soilType: scenario.soilType,
      organicMatter: noise(readings.organicMatter, 0.4),
      drainage: noise(readings.drainage, 6),
      ph: noise(readings.ph, 0.2),
      confidence: 80 + Math.round(Math.random() * 15),
    };
    setScanResult(result);
    setReadings((r) => ({
      ...r,
      organicMatter: result.organicMatter,
      drainage: Math.round(result.drainage),
      ph: result.ph,
    }));
  }, [readings.organicMatter, readings.drainage, readings.ph, scenario.soilType]);

  return {
    scenarioId,
    setScenarioId,
    cropId,
    setCropId,
    days,
    setDays,
    readings,
    setReadings,
    updateReading,
    scenario,
    crop,
    sbai,
    trend,
    gaps,
    outcome,
    counterfactuals,
    ranked,
    plan,
    alert,
    scanResult,
    simulateScan,
  };
}

export type SoilState = ReturnType<typeof useSoilState>;
