import type { SoilState } from "@/hooks/use-soil-state";
import { cn } from "@/lib/utils";

export function Counterfactuals({ state }: { state: SoilState }) {
  const best = state.counterfactuals.reduce((acc, s) =>
    s.outcome.readiness > acc.outcome.readiness ? s : acc,
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {state.counterfactuals.map((cf) => {
        const isBest = cf.id === best.id;
        const o = cf.outcome;
        const riskColor =
          o.risk === "Low"
            ? "var(--color-success)"
            : o.risk === "Moderate"
            ? "var(--color-warning)"
            : "var(--color-danger)";
        return (
          <div
            key={cf.id}
            className={cn(
              "rounded-2xl border p-6 transition-all",
              isBest
                ? "border-[var(--color-sage-deep)] bg-card shadow-md ring-2 ring-[var(--color-sage-deep)]/20"
                : "border-border bg-card",
            )}
          >
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                Scenario
              </div>
              {isBest && (
                <span className="inline-flex items-center rounded-full bg-[var(--color-sage-deep)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Best
                </span>
              )}
            </div>
            <div className="mt-2 text-xl font-semibold text-foreground">{cf.label}</div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <Mini label="Ready" value={o.readiness.toString()} />
              <Mini label="Yield" value={o.yieldIndex.toString()} />
              <Mini label="Risk" value={o.risk} valueColor={riskColor} small />
            </div>

            <p className="mt-5 text-sm text-muted-foreground leading-relaxed">{cf.explanation}</p>
          </div>
        );
      })}
    </div>
  );
}

function Mini({
  label,
  value,
  valueColor,
  small,
}: {
  label: string;
  value: string;
  valueColor?: string;
  small?: boolean;
}) {
  return (
    <div className="rounded-lg bg-muted/60 p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div
        className={`tabular mt-1 font-semibold ${small ? "text-base" : "text-xl"}`}
        style={{ color: valueColor ?? "var(--color-foreground)" }}
      >
        {value}
      </div>
    </div>
  );
}
