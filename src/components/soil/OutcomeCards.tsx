import type { SoilState } from "@/hooks/use-soil-state";

export function OutcomeCards({ state }: { state: SoilState }) {
  const o = state.outcome;
  const yieldDelta = o.yieldIndex - 100;
  const riskCfg =
    o.risk === "Low"
      ? { color: "var(--color-success)" }
      : o.risk === "Moderate"
      ? { color: "var(--color-warning)" }
      : { color: "var(--color-danger)" };
  const decisionCfg =
    o.decision === "Plant on schedule"
      ? { color: "var(--color-success)" }
      : o.decision === "Prepare aggressively"
      ? { color: "var(--color-warning)" }
      : { color: "var(--color-danger)" };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Readiness"
        value={o.readiness.toString()}
        suffix="/ 100"
        accent="var(--color-soil)"
      />
      <StatCard
        label="Yield index"
        value={o.yieldIndex.toString()}
        suffix={
          <span className="text-sm text-muted-foreground">
            {yieldDelta >= 0 ? "+" : ""}{yieldDelta}
          </span>
        }
        accent="var(--color-sage-deep)"
      />
      <StatCard
        label="Risk"
        value={o.risk}
        accent={riskCfg.color}
        valueClass="text-2xl"
      />
      <StatCard
        label="Decision"
        value={o.decision}
        accent={decisionCfg.color}
        valueClass="text-lg leading-snug"
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  suffix,
  accent,
  valueClass,
  icon,
}: {
  label: string;
  value: string;
  suffix?: React.ReactNode;
  accent: string;
  valueClass?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-3 flex items-baseline gap-2 flex-wrap">
        <div className={`tabular font-semibold text-foreground ${valueClass ?? "text-5xl"}`}>
          {value}
        </div>
        {suffix && <div className="text-sm text-muted-foreground">{suffix}</div>}
      </div>
    </div>
  );
}
