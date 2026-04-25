import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SoilState } from "@/hooks/use-soil-state";
import { METRIC_LABELS } from "@/lib/soil";

export function PlanViewer({ state }: { state: SoilState }) {
  const [active, setActive] = useState(0);
  const steps = state.plan;

  // Reset when plan length changes
  useEffect(() => {
    if (active >= steps.length) setActive(0);
  }, [steps.length, active]);

  const step = steps[active] ?? steps[0];

  return (
    <div className="grid md:grid-cols-12 gap-6 rounded-2xl border border-border bg-card overflow-hidden">
      {/* Timeline */}
      <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-border bg-muted/20 p-2">
        <ol className="space-y-1">
          {steps.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={i}>
                <button
                  onClick={() => setActive(i)}
                  className={cn(
                    "w-full text-left rounded-xl px-4 py-3 transition-all flex items-center gap-4",
                    isActive
                      ? "bg-card shadow-sm"
                      : "hover:bg-card/50",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular transition-colors",
                      isActive
                        ? "bg-[var(--color-soil)] text-[var(--color-cream)]"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    W{s.week}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {s.phase}
                    </div>
                    <div className="text-sm font-medium text-foreground truncate">
                      {s.action}
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Detail panel */}
      <div className="md:col-span-7 p-8 flex flex-col">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <span className="rounded-full bg-[var(--color-sage-deep)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
              Week {step.week}
            </span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {step.phase}
            </span>
          </div>
          <h3 className="text-2xl font-semibold tracking-tight text-foreground leading-snug">
            {step.action}
          </h3>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-muted/60 p-4">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Affects
              </div>
              <div className="mt-1 text-sm font-semibold text-foreground capitalize">
                {step.metric === "biology"
                  ? "Soil biology"
                  : step.metric === "decision"
                  ? "Decision quality"
                  : METRIC_LABELS[step.metric]}
              </div>
            </div>
            <div className="rounded-lg bg-muted/60 p-4">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Expected impact
              </div>
              <div className="mt-1 text-sm text-foreground">{step.impact}</div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={() => setActive((i) => Math.max(0, i - 1))}
            disabled={active === 0}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <div className="text-xs tabular text-muted-foreground">
            {active + 1} / {steps.length}
          </div>
          <button
            onClick={() => setActive((i) => Math.min(steps.length - 1, i + 1))}
            disabled={active === steps.length - 1}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
