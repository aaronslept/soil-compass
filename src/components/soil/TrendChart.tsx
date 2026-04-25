import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import type { SoilState } from "@/hooks/use-soil-state";

export function TrendChart({ state }: { state: SoilState }) {
  const v = state.trend.verdict;
  const cfg =
    v === "improving"
      ? { color: "var(--color-success)", icon: ArrowUpRight, label: "Improving" }
      : v === "declining"
      ? { color: "var(--color-danger)", icon: ArrowDownRight, label: "Declining" }
      : { color: "var(--color-warning)", icon: Minus, label: "Stable" };
  const Icon = cfg.icon;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            Last 30 days
          </div>
          <div className="mt-1 text-xl font-semibold text-foreground">
            Biological trend
          </div>
        </div>
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
          style={{ backgroundColor: `color-mix(in oklab, ${cfg.color} 14%, transparent)`, color: cfg.color }}
        >
          <Icon className="h-4 w-4" />
          {cfg.label}
        </div>
      </div>

      <div className="h-56 w-full -ml-4">
        <ResponsiveContainer>
          <LineChart data={state.scenario.history} margin={{ top: 5, right: 20, left: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} stroke="var(--color-border)" />
            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} stroke="var(--color-border)" />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} stroke="var(--color-border)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="co2"
              name="CO₂ µmol"
              stroke="var(--color-sage-deep)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="moisture"
              name="Moisture %"
              stroke="var(--color-clay)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">{state.trend.rationale}</p>
    </div>
  );
}
