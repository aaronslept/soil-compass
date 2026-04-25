import { crops } from "@/data/crops";
import { cn } from "@/lib/utils";
import type { SoilState } from "@/hooks/use-soil-state";
import { METRIC_ORDER, METRIC_LABELS } from "@/lib/soil";

export function CropPicker({ state }: { state: SoilState }) {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {crops.map((c) => {
          const active = state.cropId === c.id;
          return (
            <button
              key={c.id}
              onClick={() => state.setCropId(c.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                active
                  ? "border-[var(--color-sage-deep)] bg-[var(--color-sage-deep)] text-white shadow-sm"
                  : "border-border bg-card text-foreground hover:border-[var(--color-sage-deep)]/60",
              )}
            >
              <span className="text-base leading-none">{c.emoji}</span>
              {c.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-border bg-card overflow-hidden reveal">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 divide-x divide-border">
          {METRIC_ORDER.map((m) => {
            const r = state.crop.targets[m];
            return (
              <div key={m} className="p-4">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {METRIC_LABELS[m]}
                </div>
                <div className="mt-1 tabular text-sm font-semibold text-foreground">
                  {r.min}–{r.max}
                </div>
                {r.unit && <div className="text-xs text-muted-foreground">{r.unit}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
