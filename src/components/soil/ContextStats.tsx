import { contextStats } from "@/data/context";

export function ContextStats() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {contextStats.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border bg-card p-8 transition-shadow hover:shadow-sm"
          >
            <div className="tabular text-5xl md:text-6xl font-semibold tracking-tight text-[var(--color-soil)]">
              {s.value}
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground/85">{s.label}</p>
            <div className="mt-4 text-[11px] uppercase tracking-wider text-muted-foreground">
              {s.source}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-xs text-muted-foreground">
        Sources cited above. Demo uses fabricated soil readings; the public stats are real.
      </div>
    </div>
  );
}
