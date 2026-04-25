import type { Scenario } from "./types";

function seededHistory(
  base: { co2: number; moisture: number },
  drift: { co2: number; moisture: number },
  noise = 0.6,
): { day: number; co2: number; moisture: number }[] {
  const out: { day: number; co2: number; moisture: number }[] = [];
  for (let d = 0; d < 30; d++) {
    const t = d / 29;
    const co2 = base.co2 + drift.co2 * t + Math.sin(d * 0.7) * noise;
    const moisture = base.moisture + drift.moisture * t + Math.cos(d * 0.5) * noise * 1.2;
    out.push({
      day: d + 1,
      co2: +co2.toFixed(2),
      moisture: +moisture.toFixed(1),
    });
  }
  return out;
}

export const scenarios: Scenario[] = [
  {
    id: "depleted-corn",
    name: "Depleted corn field",
    tagline: "Years of monoculture, exhausted nutrients",
    story:
      "A mid-Iowa plot that's been pushed hard for six straight corn seasons. Organic matter has thinned out, biology is sluggish, and nitrogen runs low without heavy fertilizer.",
    soilType: "Silty loam",
    readings: {
      ph: 5.8,
      nitrogen: 18,
      moisture: 22,
      drainage: 55,
      organicMatter: 1.6,
      conductivity: 0.9,
      temperature: 16,
      co2: 2.1,
    },
    history: seededHistory({ co2: 3.4, moisture: 26 }, { co2: -1.6, moisture: -5 }),
  },
  {
    id: "waterlogged-clay",
    name: "Waterlogged backyard clay",
    tagline: "Heavy clay, poor drainage, stays wet",
    story:
      "A suburban backyard with dense clay soil. After spring rains it stays saturated for days — roots struggle, biology slows, and seedlings rot before they establish.",
    soilType: "Heavy clay",
    readings: {
      ph: 7.4,
      nitrogen: 32,
      moisture: 48,
      drainage: 22,
      organicMatter: 2.4,
      conductivity: 1.6,
      temperature: 14,
      co2: 1.8,
    },
    history: seededHistory({ co2: 2.0, moisture: 42 }, { co2: -0.3, moisture: 8 }),
  },
  {
    id: "average-bed",
    name: "Average raised bed",
    tagline: "Decent garden mix, moderate health",
    story:
      "A two-year-old raised bed with a standard garden mix. Nothing wrong, nothing exceptional — a fair starting point that benefits from targeted attention.",
    soilType: "Sandy loam",
    readings: {
      ph: 6.6,
      nitrogen: 38,
      moisture: 28,
      drainage: 62,
      organicMatter: 3.4,
      conductivity: 1.1,
      temperature: 19,
      co2: 3.2,
    },
    history: seededHistory({ co2: 3.0, moisture: 28 }, { co2: 0.4, moisture: 0 }),
  },
  {
    id: "healthy-managed",
    name: "Healthy managed soil",
    tagline: "Cover crops, compost, vibrant biology",
    story:
      "A regenerative plot under careful management for five years: cover crops in winter, compost amendments, no-till. Biology is strong and trending upward.",
    soilType: "Loam",
    readings: {
      ph: 6.8,
      nitrogen: 52,
      moisture: 32,
      drainage: 75,
      organicMatter: 5.6,
      conductivity: 1.3,
      temperature: 21,
      co2: 4.8,
    },
    history: seededHistory({ co2: 4.2, moisture: 30 }, { co2: 0.9, moisture: 2 }),
  },
];

export const scenarioById = (id: string) =>
  scenarios.find((s) => s.id === id) ?? scenarios[0];
