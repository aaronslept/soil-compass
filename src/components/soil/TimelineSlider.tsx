import { Slider } from "@/components/ui/slider";
import type { SoilState } from "@/hooks/use-soil-state";

export function TimelineSlider({ state }: { state: SoilState }) {
  const ideal = state.crop.idealPrepDays;
  const ratio = state.days / ideal;
  const verdict =
    ratio < 0.5
      ? { label: "Tight window", color: "text-[var(--color-danger)]" }
      : ratio < 0.85
      ? { label: "Workable", color: "text-[var(--color-warning)]" }
      : ratio < 1.3
      ? { label: "Comfortable", color: "text-[var(--color-success)]" }
      : { label: "Plenty of time", color: "text-[var(--color-sage-deep)]" };

  return (
    <div className="rounded-2xl border border-border bg-card p-8">
      <div className="flex items-baseline justify-between mb-6">
        <div>
          <div className="text-sm text-muted-foreground">Days until I want to plant</div>
          <div className="mt-2 tabular text-5xl font-semibold text-foreground">{state.days}</div>
        </div>
        <div className="text-right">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            Ideal prep for {state.crop.name.toLowerCase()}
          </div>
          <div className="mt-1 tabular text-lg font-medium text-foreground">~{ideal} days</div>
          <div className={`mt-1 text-sm font-medium ${verdict.color}`}>{verdict.label}</div>
        </div>
      </div>

      <Slider
        value={[state.days]}
        onValueChange={(v) => state.setDays(v[0])}
        min={1}
        max={90}
        step={1}
      />

      <div className="mt-3 flex justify-between text-xs text-muted-foreground tabular">
        <span>1 day</span>
        <span>45</span>
        <span>90 days</span>
      </div>
    </div>
  );
}
