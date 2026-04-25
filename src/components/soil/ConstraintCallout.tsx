import { AlertTriangle, Target } from "lucide-react";
import type { SoilState } from "@/hooks/use-soil-state";
import { METRIC_LABELS } from "@/lib/soil";

export function ConstraintCallout({ state }: { state: SoilState }) {
  const p = state.outcome.primary;
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-gradient-to-br from-card to-[var(--color-accent)]/40 p-8">
        <div className="flex items-start gap-5">
          <div className="rounded-xl bg-[var(--color-soil)]/10 p-3 mt-1">
            <Target className="h-6 w-6 text-[var(--color-soil)]" />
          </div>
          <div className="flex-1">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Primary constraint
            </div>
            <div className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
              {p ? METRIC_LABELS[p.metric] : "None — soil is on target"}
            </div>
            {p && (
              <p className="mt-2 text-sm text-muted-foreground">
                {METRIC_LABELS[p.metric]} is {p.status} target ({p.current} vs {p.range.min}–
                {p.range.max} {p.range.unit}). Weighted by {state.crop.name.toLowerCase()}'s
                sensitivity, this is the single biggest yield bottleneck.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
          Why the score is what it is
        </div>
        <ul className="space-y-2">
          {state.outcome.reasons.map((r, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-foreground/85">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--color-soil)] flex-shrink-0" />
              <span className="leading-relaxed">{r}</span>
            </li>
          ))}
        </ul>
      </div>

      {state.alert && (
        <div className="flex items-start gap-3 rounded-xl border border-[var(--color-warning)]/40 bg-[var(--color-warning)]/8 p-4 reveal"
             style={{ backgroundColor: "color-mix(in oklab, var(--color-warning) 10%, transparent)" }}>
          <AlertTriangle className="h-5 w-5 text-[var(--color-warning)] flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-foreground">Missed-window alert</div>
            <div className="mt-0.5 text-sm text-muted-foreground">{state.alert}</div>
          </div>
        </div>
      )}
    </div>
  );
}
