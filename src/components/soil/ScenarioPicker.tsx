import { scenarios } from "@/data/scenarios";
import { cn } from "@/lib/utils";
import type { SoilState } from "@/hooks/use-soil-state";

export function ScenarioPicker({ state }: { state: SoilState }) {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {scenarios.map((s) => {
          const active = state.scenarioId === s.id;
          return (
            <button
              key={s.id}
              onClick={() => state.setScenarioId(s.id)}
              className={cn(
                "group relative text-left rounded-2xl border p-5 transition-all",
                active
                  ? "border-[var(--color-soil)] bg-card shadow-md ring-2 ring-[var(--color-soil)]/15"
                  : "border-border bg-card/60 hover:border-[var(--color-soil)]/50 hover:bg-card",
              )}
            >
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                {s.soilType}
              </div>
              <div className="mt-2 text-base font-semibold text-foreground leading-snug">
                {s.name}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.tagline}</div>
              <div
                className={cn(
                  "mt-4 h-1 w-full rounded-full transition-colors",
                  active ? "bg-[var(--color-soil)]" : "bg-border",
                )}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl bg-card border border-border p-5 reveal">
        <p className="text-[15px] leading-relaxed text-foreground/80">{state.scenario.story}</p>
      </div>
    </div>
  );
}
