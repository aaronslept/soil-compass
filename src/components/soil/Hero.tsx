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

      <div className="mx-auto max-w-6xl px-6 pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sage-deep)]" />
            Demo soil intelligence
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.05]">
            Know your soil
            <span className="text-[var(--color-soil)]"> before you plant.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground leading-relaxed">
            Pick a scenario, pick a crop, get readiness, yield, risk and a weekly prep plan.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <a
              href="#workspace"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-soil)] px-5 py-2.5 text-sm font-medium text-[var(--color-cream)] shadow-sm transition-all hover:bg-[var(--color-soil-deep)]"
            >
              Start
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
