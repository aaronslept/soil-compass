export type MetricKey =
  | "ph"
  | "nitrogen"
  | "moisture"
  | "drainage"
  | "organicMatter"
  | "conductivity"
  | "temperature"
  | "co2";

export type Readings = Record<MetricKey, number>;

export interface Range {
  min: number;
  max: number;
  unit: string;
  label: string;
}

export type TargetRanges = Record<MetricKey, Range>;

export interface Scenario {
  id: string;
  name: string;
  tagline: string;
  story: string;
  readings: Readings;
  history: { day: number; co2: number; moisture: number }[];
  soilType: string;
}

export interface Crop {
  id: string;
  name: string;
  emoji: string;
  idealPrepDays: number;
  sensitivity: Partial<Record<MetricKey, number>>; // 0..1 weight
  targets: TargetRanges;
}

export interface ActionItem {
  id: string;
  name: string;
  constraint: MetricKey | "biology";
  costMin: number;
  costMax: number;
  yieldGain: number; // approximate yield-index points
  description: string;
}

export interface ContextStat {
  value: string;
  label: string;
  source: string;
}
