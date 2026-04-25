import { TrendingUp } from "lucide-react";
import type { SoilState } from "@/hooks/use-soil-state";
import { METRIC_LABELS } from "@/lib/soil";

export function RoiActions({ state }: { state: SoilState }) {
  if (state.ranked.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
        All metrics are within crop tolerance — no interventions ranked.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      {state.ranked.map((a, i) => (
        <div
          key={a.id}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 items-center border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors"
        >
          <div className="md:col-span-1 tabular text-xs font-semibold text-muted-foreground">
            #{i + 1}
          </div>
          <div className="md:col-span-5">
            <div className="text-sm font-semibold text-foreground">{a.name}</div>
            <div className="mt-0.5 text-xs text-muted-foreground">{a.description}</div>
          </div>
          <div className="md:col-span-2 text-xs">
            <div className="text-muted-foreground uppercase tracking-wider">Targets</div>
            <div className="mt-0.5 text-foreground font-medium capitalize">
              {a.constraint === "biology" ? "Biology" : METRIC_LABELS[a.constraint]}
            </div>
          </div>
          <div className="md:col-span-2 text-xs">
            <div className="text-muted-foreground uppercase tracking-wider">Cost</div>
            <div className="mt-0.5 tabular text-foreground font-medium">
              ${a.costMin}–${a.costMax}
            </div>
          </div>
          <div className="md:col-span-2 flex md:justify-end">
            <span
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: "color-mix(in oklab, var(--color-success) 15%, transparent)",
                color: "var(--color-success)",
              }}
            >
              <TrendingUp className="h-3 w-3" />
              +{a.yieldGain} yield
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
