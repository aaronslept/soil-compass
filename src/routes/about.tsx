import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { TopBar } from "@/components/soil/TopBar";
import { Footer } from "@/components/soil/Footer";
import { Section } from "@/components/soil/Section";
import { ContextStats } from "@/components/soil/ContextStats";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SoilCompass" },
      {
        name: "description",
        content:
          "SoilCompass turns one soil reading into a planting decision. Learn the premise behind the demo and the real-world soil facts that motivate it.",
      },
      { property: "og:title", content: "About — SoilCompass" },
      {
        property: "og:description",
        content: "The premise behind SoilCompass — and the soil facts that motivate it.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-3xl px-6 pt-20 pb-12">
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              The decision under every harvest is buried in the soil.
            </h1>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              SoilCompass is a demo of what soil intelligence could feel like in your pocket: pick a
              scenario, pick a crop, set a planting date, edit a single reading or simulate a camera
              scan — and watch readiness, yield, risk, and a weekly prep plan recompute live.
            </p>
          </div>
        </section>

        <Section eyebrow="The premise" title="One reading, one decision" compact>
          <div className="prose prose-neutral max-w-3xl text-[15px] leading-relaxed text-foreground/85">
            <p>
              Most growers don't get a continuous stream of soil data. They get one or two readings
              a season, plus a gut feel. The hard part isn't measuring soil — it's turning a single
              measurement into <em>a decision</em>: plant on schedule, prepare aggressively, or
              delay.
            </p>
            <p className="mt-4">
              SoilCompass models that decision. It pulls in a Soil Biological Age Index, a
              30-day biological trend, a gap analysis against the chosen crop, a primary constraint
              calculator, three counterfactual futures, an ROI-ranked action list, and a
              week-by-week plan — all from one set of inputs.
            </p>
            <p className="mt-4">
              The data shown in the demo is fabricated. The math, the structure, and the
              real-world public statistics are not.
            </p>
          </div>
        </Section>

        <Section eyebrow="Why it matters" title="A few facts, in case you forgot" compact>
          <ContextStats />
        </Section>

        <Section compact>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-soil)] px-6 py-3 text-sm font-medium text-[var(--color-cream)] shadow-sm transition-all hover:bg-[var(--color-soil-deep)]"
          >
            Try the demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
