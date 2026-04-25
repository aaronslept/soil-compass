import { useState } from "react";
import { Camera, Loader2, Check, Info } from "lucide-react";
import type { SoilState } from "@/hooks/use-soil-state";
import { METRIC_ORDER, METRIC_LABELS, METRIC_UNITS, METRIC_DESCRIPTIONS } from "@/lib/soil";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";

export function ReadingsPanel({ state }: { state: SoilState }) {
  const [scanning, setScanning] = useState(false);

  const onScan = () => {
    setScanning(true);
    setTimeout(() => {
      state.simulateScan();
      setScanning(false);
    }, 1400);
  };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {METRIC_ORDER.map((m) => {
            const v = state.readings[m];
            const stepSizes: Record<string, number> = {
              ph: 0.1,
              nitrogen: 1,
              moisture: 1,
              drainage: 1,
              organicMatter: 0.1,
              conductivity: 0.1,
              temperature: 0.5,
              co2: 0.1,
            };
            const step = stepSizes[m] ?? 1;
            const range = state.crop.targets[m];

            // Compute display range and dot position for zone bar
            const displayMin = range.min * 0.5;
            const displayMax = range.max * 1.5;
            const displaySpan = displayMax - displayMin || 1;
            const clampedV = Math.max(displayMin, Math.min(displayMax, v));
            const dotPct = ((clampedV - displayMin) / displaySpan) * 100;
            const optMinPct = ((range.min - displayMin) / displaySpan) * 100;
            const optMaxPct = ((range.max - displayMin) / displaySpan) * 100;

            return (
              <div
                key={m}
                className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-sm"
              >
                <div className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {METRIC_LABELS[m]}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        className="ml-0.5 text-muted-foreground/60 hover:text-muted-foreground transition-colors"
                        aria-label={`What is ${METRIC_LABELS[m]}?`}
                      >
                        <Info className="h-3 w-3" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-56 text-xs leading-relaxed">
                      {METRIC_DESCRIPTIONS[m]}
                    </TooltipContent>
                  </Tooltip>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() =>
                      state.updateReading(m, +(v - step).toFixed(2))
                    }
                    className="h-6 w-6 rounded-md border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    aria-label="decrease"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={v}
                    step={step}
                    onChange={(e) =>
                      state.updateReading(m, parseFloat(e.target.value) || 0)
                    }
                    className="tabular w-full bg-transparent text-center text-lg font-semibold text-foreground outline-none focus:text-[var(--color-soil)]"
                  />
                  <button
                    onClick={() =>
                      state.updateReading(m, +(v + step).toFixed(2))
                    }
                    className="h-6 w-6 rounded-md border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    aria-label="increase"
                  >
                    +
                  </button>
                </div>
                <div className="mt-1 text-center text-xs text-muted-foreground">
                  {METRIC_UNITS[m] || "—"}
                </div>

                {/* Range-zone bar */}
                <div
                  className="mt-3 relative h-1.5 rounded-full overflow-hidden"
                  aria-label={`Optimal range: ${range.min}–${range.max} ${METRIC_UNITS[m]}`}
                >
                  {/* Low zone */}
                  <div
                    className="absolute top-0 left-0 h-full"
                    style={{
                      width: `${optMinPct}%`,
                      backgroundColor: "var(--color-warning)",
                      opacity: 0.45,
                    }}
                  />
                  {/* Optimal zone */}
                  <div
                    className="absolute top-0 h-full"
                    style={{
                      left: `${optMinPct}%`,
                      width: `${optMaxPct - optMinPct}%`,
                      backgroundColor: "var(--color-success)",
                      opacity: 0.55,
                    }}
                  />
                  {/* High zone */}
                  <div
                    className="absolute top-0 h-full"
                    style={{
                      left: `${optMaxPct}%`,
                      right: 0,
                      backgroundColor: "var(--color-danger)",
                      opacity: 0.45,
                    }}
                  />
                  {/* Current value dot */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white border border-border shadow-sm transition-all duration-300"
                    style={{ left: `calc(${dotPct}% - 5px)` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-border bg-gradient-to-br from-card to-[var(--color-accent)]/30 p-6 relative overflow-hidden">
          {/* Scanning line animation */}
          {scanning && (
            <div
              className="pointer-events-none absolute inset-0 z-10"
              aria-hidden="true"
            >
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[var(--color-soil)]/60"
                style={{ animation: "scan-line 1.2s ease-in-out infinite" }}
              />
            </div>
          )}

          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div className="max-w-md">
              <div className="text-sm font-semibold text-foreground">Camera soil scan</div>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                Simulate a phone-based classification. Estimates soil type, organic matter, drainage,
                and pH with a confidence score, then updates your readings.
              </p>
            </div>
            <button
              onClick={onScan}
              disabled={scanning}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-all hover:bg-foreground/90 disabled:opacity-70"
            >
              {scanning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Scanning…
                </>
              ) : (
                <>
                  <Camera className="h-4 w-4" />
                  Run scan
                </>
              )}
            </button>
          </div>

          {state.scanResult && !scanning && (
            <div className="mt-5 grid grid-cols-2 md:grid-cols-5 gap-3 reveal">
              <ScanCell label="Soil type" value={state.scanResult.soilType} />
              <ScanCell label="Organic matter" value={`${state.scanResult.organicMatter}%`} />
              <ScanCell label="Drainage" value={`${Math.round(state.scanResult.drainage)}%`} />
              <ScanCell label="pH" value={state.scanResult.ph.toFixed(1)} />
              <ScanCell
                label="Confidence"
                value={
                  <span className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-[var(--color-success)]" />
                    {state.scanResult.confidence}%
                  </span>
                }
              />
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}

function ScanCell({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-card border border-border p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 tabular text-sm font-semibold text-foreground">{value}</div>
    </div>
  );
}
