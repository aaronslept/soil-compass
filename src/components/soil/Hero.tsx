import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div
          className="blob"
          style={{
            top: "-10%",
            left: "-10%",
            width: "60vw",
            height: "60vw",
            background:
              "radial-gradient(circle at 30% 30%, var(--color-sage) 0%, transparent 70%)",
          }}
        />
        <div
          className="blob"
          style={{
            bottom: "-20%",
            right: "-10%",
            width: "55vw",
            height: "55vw",
            background:
              "radial-gradient(circle at 60% 60%, var(--color-clay) 0%, transparent 70%)",
            animationDelay: "-7s",
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-32 pb-28 md:pt-40 md:pb-36">
        <div className="max-w-3xl reveal">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sage-deep)]" />
            Demo intelligence for the soil under your crop
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-foreground leading-[1.02]">
            Know your soil
            <br />
            <span className="text-[var(--color-soil)]">before you plant.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            SoilCompass turns one reading into a planting decision — gap analysis, biological trend,
            yield forecast, ROI-ranked actions, and a week-by-week prep plan.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <a
              href="#scenario"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-soil)] px-6 py-3 text-sm font-medium text-[var(--color-cream)] shadow-sm transition-all hover:bg-[var(--color-soil-deep)] hover:shadow-md"
            >
              Start the demo
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#counterfactuals"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              See the comparison →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
