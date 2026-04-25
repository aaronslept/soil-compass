import { TrendingUp, TrendingDown, Calendar, Sprout, ShieldAlert, ShieldCheck, Shield } from "lucide-react";
import type { SoilState } from "@/hooks/use-soil-state";

export function OutcomeCards({ state }: { state: SoilState }) {
  const o = state.outcome;
  const yieldDelta = o.yieldIndex - 100;
  const riskCfg =
    o.risk === "Low"
      ? { color: "var(--color-success)", icon: ShieldCheck }
      : o.risk === "Moderate"
      ? { color: "var(--color-warning)", icon: Shield }
      : { color: "var(--color-danger)", icon: ShieldAlert };
  const RiskIcon = riskCfg.icon;
  const decisionCfg =
    o.decision === "Plant on schedule"
      ? { color: "var(--color-success)", icon: Sprout }
      : o.decision === "Prepare aggressively"
      ? { color: "var(--color-warning)", icon: Calendar }
      : { color: "var(--color-danger)", icon: Calendar };
  const DecisionIcon = decisionCfg.icon;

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
          <span
            className="inline-flex items-center gap-1 text-sm"
            style={{ color: yieldDelta >= 0 ? "var(--color-success)" : "var(--color-danger)" }}
          >
            {yieldDelta >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            {yieldDelta >= 0 ? "+" : ""}{yieldDelta}
          </span>
        }
        accent="var(--color-sage-deep)"
      />
      <StatCard
        label="Risk"
        value={o.risk}
        accent={riskCfg.color}
        valueClass="text-3xl"
        icon={<RiskIcon className="h-6 w-6" style={{ color: riskCfg.color }} />}
      />
      <StatCard
        label="Decision"
        value={o.decision}
        accent={decisionCfg.color}
        valueClass="text-xl leading-snug"
        icon={<DecisionIcon className="h-6 w-6" style={{ color: decisionCfg.color }} />}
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
    <div className="rounded-2xl border border-border bg-card p-6 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 h-1 w-full"
        style={{ backgroundColor: accent }}
      />
      <div className="flex items-start justify-between">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        {icon}
      </div>
      <div className="mt-3 flex items-baseline gap-2 flex-wrap">
        <div className={`tabular font-semibold text-foreground ${valueClass ?? "text-5xl"}`}>
          {value}
        </div>
        {suffix && <div className="text-sm text-muted-foreground">{suffix}</div>}
      </div>
    </div>
  );
}
