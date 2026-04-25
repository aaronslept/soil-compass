import type { SoilState } from "@/hooks/use-soil-state";

export function SbaiGauge({ state }: { state: SoilState }) {
  const v = state.sbai;
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (v / 100) * circumference;
  const color =
    v >= 70 ? "var(--color-sage-deep)" : v >= 45 ? "var(--color-warning)" : "var(--color-clay)";
  const verdict = v >= 75 ? "Vibrant" : v >= 55 ? "Active" : v >= 35 ? "Sluggish" : "Dormant";

  return (
    <div className="grid md:grid-cols-2 gap-8 items-center rounded-2xl border border-border bg-card p-8">
      <div className="flex justify-center">
        <div className="relative h-56 w-56">
          <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
            <circle
              cx="110"
              cy="110"
              r={radius}
              stroke="var(--color-border)"
              strokeWidth="14"
              fill="none"
            />
            <circle
              cx="110"
              cy="110"
              r={radius}
              stroke={color}
              strokeWidth="14"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 0.8s ease, stroke 0.4s ease" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="tabular text-6xl font-semibold text-foreground">{v}</div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
              SBAI score
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="text-sm uppercase tracking-wider text-[var(--color-sage-deep)]">
          Soil Biological Age Index
        </div>
        <div className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{verdict}</div>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          A composite of temperature, moisture, CO₂ respiration, organic matter, drainage, and
          conductivity. Higher means more active microbial life — the engine that delivers
          nutrients to your crop.
        </p>
        <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
          <Driver label="CO₂" value={state.readings.co2.toFixed(1)} unit="µmol" />
          <Driver label="Org. matter" value={state.readings.organicMatter.toFixed(1)} unit="%" />
          <Driver label="Moisture" value={state.readings.moisture.toString()} unit="%" />
        </div>
      </div>
    </div>
  );
}

function Driver({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-lg bg-muted/60 p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="tabular mt-1 text-sm font-semibold text-foreground">
        {value} <span className="text-xs font-normal text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}
