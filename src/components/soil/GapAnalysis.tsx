import { Check, ArrowDown, ArrowUp } from "lucide-react";
import type { SoilState } from "@/hooks/use-soil-state";
import { METRIC_LABELS, METRIC_UNITS } from "@/lib/soil";

export function GapAnalysis({ state }: { state: SoilState }) {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border">
        <div className="col-span-3">Metric</div>
        <div className="col-span-2 text-right">Current</div>
        <div className="col-span-2 text-right">Target</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-3">Score</div>
      </div>
      {state.gaps.map((g) => {
        const statusCfg =
          g.status === "ready"
            ? { color: "var(--color-success)", icon: Check, label: "Ready" }
            : g.status === "below"
            ? { color: "var(--color-warning)", icon: ArrowDown, label: "Below" }
            : { color: "var(--color-danger)", icon: ArrowUp, label: "Above" };
        const Icon = statusCfg.icon;

        return (
          <div
            key={g.metric}
            className="grid grid-cols-2 md:grid-cols-12 gap-4 px-6 py-4 items-center border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors"
          >
            <div className="md:col-span-3 text-sm font-medium text-foreground">
              {METRIC_LABELS[g.metric]}
            </div>
            <div className="md:col-span-2 text-right tabular text-sm text-foreground">
              {g.current} <span className="text-xs text-muted-foreground">{METRIC_UNITS[g.metric]}</span>
            </div>
            <div className="md:col-span-2 text-right tabular text-sm text-muted-foreground">
              {g.range.min}–{g.range.max}
            </div>
            <div className="md:col-span-2">
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: `color-mix(in oklab, ${statusCfg.color} 14%, transparent)`,
                  color: statusCfg.color,
                }}
              >
                <Icon className="h-3 w-3" />
                {statusCfg.label}
              </span>
            </div>
            <div className="md:col-span-3 col-span-2 flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${g.score}%`,
                    backgroundColor: statusCfg.color,
                  }}
                />
              </div>
              <span className="tabular text-xs text-muted-foreground w-8 text-right">{g.score}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
