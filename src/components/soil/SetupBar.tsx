import { scenarios } from "@/data/scenarios";
import { crops } from "@/data/crops";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import type { SoilState } from "@/hooks/use-soil-state";

export function SetupBar({ state }: { state: SoilState }) {
  const ratio = state.days / state.crop.idealPrepDays;
  const verdict =
    ratio < 0.5 ? "Tight" : ratio < 0.85 ? "Workable" : ratio < 1.3 ? "Comfortable" : "Plenty";

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
        {/* Scenario */}
        <div className="p-5">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
            Soil scenario
          </div>
          <select
            value={state.scenarioId}
            onChange={(e) => state.setScenarioId(e.target.value)}
            className="w-full bg-transparent text-base font-semibold text-foreground outline-none cursor-pointer hover:text-[var(--color-soil)] transition-colors appearance-none"
          >
            {scenarios.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <div className="mt-1 text-xs text-muted-foreground truncate">
            {state.scenario.tagline}
          </div>
        </div>

        {/* Crop */}
        <div className="p-5">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
            Crop
          </div>
          <div className="flex flex-wrap gap-1.5">
            {crops.map((c) => {
              const active = state.cropId === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => state.setCropId(c.id)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "bg-[var(--color-sage-deep)] text-white"
                      : "bg-muted text-foreground hover:bg-muted/70",
                  )}
                  title={c.name}
                >
                  <span>{c.emoji}</span>
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Days */}
        <div className="p-5">
          <div className="flex items-baseline justify-between mb-2">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Days until planting
            </div>
            <div className="text-[10px] text-muted-foreground">
              ideal ~{state.crop.idealPrepDays}d · {verdict}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="tabular text-2xl font-semibold text-foreground w-10">
              {state.days}
            </span>
            <Slider
              value={[state.days]}
              onValueChange={(v) => state.setDays(v[0])}
              min={1}
              max={90}
              step={1}
              className="flex-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
