import type { Crop, TargetRanges } from "./types";

const baseTargets = (overrides: Partial<TargetRanges> = {}): TargetRanges => ({
  ph: { min: 6.0, max: 7.0, unit: "", label: "pH" },
  nitrogen: { min: 30, max: 60, unit: "ppm", label: "Nitrogen" },
  moisture: { min: 22, max: 35, unit: "%", label: "Moisture" },
  drainage: { min: 55, max: 80, unit: "%", label: "Drainage" },
  organicMatter: { min: 3, max: 6, unit: "%", label: "Organic matter" },
  conductivity: { min: 0.8, max: 1.6, unit: "dS/m", label: "Conductivity" },
  temperature: { min: 16, max: 26, unit: "°C", label: "Temperature" },
  co2: { min: 2.5, max: 5, unit: "µmol/m²/s", label: "CO₂ activity" },
  ...overrides,
});

export const crops: Crop[] = [
  {
    id: "corn",
    name: "Corn",
    emoji: "🌽",
    idealPrepDays: 35,
    sensitivity: { nitrogen: 1, ph: 0.8, moisture: 0.7, drainage: 0.7, organicMatter: 0.6 },
    targets: baseTargets({
      ph: { min: 6.0, max: 6.8, unit: "", label: "pH" },
      nitrogen: { min: 45, max: 80, unit: "ppm", label: "Nitrogen" },
      drainage: { min: 60, max: 85, unit: "%", label: "Drainage" },
    }),
  },
  {
    id: "tomatoes",
    name: "Tomatoes",
    emoji: "🍅",
    idealPrepDays: 28,
    sensitivity: { ph: 0.9, organicMatter: 0.9, drainage: 0.8, moisture: 0.7, nitrogen: 0.6 },
    targets: baseTargets({
      ph: { min: 6.2, max: 6.8, unit: "", label: "pH" },
      organicMatter: { min: 4, max: 7, unit: "%", label: "Organic matter" },
      drainage: { min: 65, max: 85, unit: "%", label: "Drainage" },
    }),
  },
  {
    id: "wheat",
    name: "Wheat",
    emoji: "🌾",
    idealPrepDays: 30,
    sensitivity: { nitrogen: 0.9, ph: 0.7, drainage: 0.7, moisture: 0.6 },
    targets: baseTargets({
      ph: { min: 6.0, max: 7.0, unit: "", label: "pH" },
      nitrogen: { min: 40, max: 70, unit: "ppm", label: "Nitrogen" },
      drainage: { min: 55, max: 80, unit: "%", label: "Drainage" },
    }),
  },
  {
    id: "rice",
    name: "Rice",
    emoji: "🍚",
    idealPrepDays: 25,
    sensitivity: { moisture: 1, nitrogen: 0.8, ph: 0.6, organicMatter: 0.6 },
    targets: baseTargets({
      moisture: { min: 40, max: 70, unit: "%", label: "Moisture" },
      drainage: { min: 15, max: 40, unit: "%", label: "Drainage" },
      ph: { min: 5.5, max: 7.0, unit: "", label: "pH" },
    }),
  },
  {
    id: "guava",
    name: "Guava",
    emoji: "🟢",
    idealPrepDays: 45,
    sensitivity: { drainage: 0.9, ph: 0.7, organicMatter: 0.8, conductivity: 0.6 },
    targets: baseTargets({
      ph: { min: 5.5, max: 7.0, unit: "", label: "pH" },
      drainage: { min: 65, max: 90, unit: "%", label: "Drainage" },
      organicMatter: { min: 3, max: 6, unit: "%", label: "Organic matter" },
    }),
  },
  {
    id: "lemon",
    name: "Lemon",
    emoji: "🍋",
    idealPrepDays: 50,
    sensitivity: { drainage: 0.9, ph: 0.8, conductivity: 0.7, organicMatter: 0.6 },
    targets: baseTargets({
      ph: { min: 5.8, max: 7.0, unit: "", label: "pH" },
      drainage: { min: 70, max: 90, unit: "%", label: "Drainage" },
      conductivity: { min: 0.6, max: 1.2, unit: "dS/m", label: "Conductivity" },
    }),
  },
  {
    id: "chilli",
    name: "Chilli",
    emoji: "🌶️",
    idealPrepDays: 22,
    sensitivity: { ph: 0.8, drainage: 0.8, organicMatter: 0.7, moisture: 0.6 },
    targets: baseTargets({
      ph: { min: 6.0, max: 6.8, unit: "", label: "pH" },
      drainage: { min: 60, max: 85, unit: "%", label: "Drainage" },
      organicMatter: { min: 3, max: 6, unit: "%", label: "Organic matter" },
    }),
  },
];

export const cropById = (id: string) => crops.find((c) => c.id === id) ?? crops[0];
