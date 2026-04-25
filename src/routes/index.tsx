import { createFileRoute } from "@tanstack/react-router";
import { useSoilState } from "@/hooks/use-soil-state";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { TopBar } from "@/components/soil/TopBar";
import { Hero } from "@/components/soil/Hero";
import { Section } from "@/components/soil/Section";
import { SetupBar } from "@/components/soil/SetupBar";
import { ReadingsPanel } from "@/components/soil/ReadingsPanel";
import { SbaiGauge } from "@/components/soil/SbaiGauge";
import { TrendChart } from "@/components/soil/TrendChart";
import { GapAnalysis } from "@/components/soil/GapAnalysis";
import { OutcomeCards } from "@/components/soil/OutcomeCards";
import { ConstraintCallout } from "@/components/soil/ConstraintCallout";
import { Counterfactuals } from "@/components/soil/Counterfactuals";
import { RoiActions } from "@/components/soil/RoiActions";
import { PlanViewer } from "@/components/soil/PlanViewer";
import { ContextStats } from "@/components/soil/ContextStats";
import { Footer } from "@/components/soil/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SoilCompass — Know your soil before you plant" },
      {
        name: "description",
        content:
          "An Apple-minimal soil intelligence demo: gap analysis, biological trend, yield forecast, ROI-ranked actions and a week-by-week prep plan.",
      },
      { property: "og:title", content: "SoilCompass — Know your soil before you plant" },
      {
        property: "og:description",
        content:
          "Pick a scenario, pick a crop, get readiness, yield, risk, counterfactuals and a weekly plan.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const state = useSoilState();

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar readiness={state.outcome.readiness} />

      <main className="flex-1">
        <Hero />

        {/* Single workspace */}
        <section id="workspace" className="scroll-mt-24 pb-20">
          <div className="mx-auto max-w-6xl px-6 space-y-6">
            {/* Scenario / Crop / Days in one bar */}
            <SetupBar state={state} />

            {/* Always-visible verdict */}
            <OutcomeCards state={state} />

            {/* Tabbed deep dive */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="h-14 bg-muted/60">
                <TabsTrigger value="overview" className="flex flex-col items-center gap-0.5 py-1.5">
                  <span className="text-sm">Overview</span>
                  <span className="text-[10px] text-muted-foreground font-normal">Soil health</span>
                </TabsTrigger>
                <TabsTrigger value="readings" className="flex flex-col items-center gap-0.5 py-1.5">
                  <span className="text-sm">Readings</span>
                  <span className="text-[10px] text-muted-foreground font-normal">Edit & scan</span>
                </TabsTrigger>
                <TabsTrigger value="plan" className="flex flex-col items-center gap-0.5 py-1.5">
                  <span className="text-sm">Plan</span>
                  <span className="text-[10px] text-muted-foreground font-normal">Actions & prep</span>
                </TabsTrigger>
                <TabsTrigger value="details" className="flex flex-col items-center gap-0.5 py-1.5">
                  <span className="text-sm">Details</span>
                  <span className="text-[10px] text-muted-foreground font-normal">Full metrics</span>
                </TabsTrigger>
              </TabsList>

              {/* OVERVIEW: scenario story + constraint + trend */}
              <TabsContent value="overview" className="mt-6 space-y-6">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                    Scenario story
                  </div>
                  <p className="text-[15px] leading-relaxed text-foreground/85">
                    {state.scenario.story}
                  </p>
                </div>

                <ConstraintCallout state={state} />

                <div className="grid lg:grid-cols-2 gap-6">
                  <SbaiGauge state={state} />
                  <TrendChart state={state} />
                </div>
              </TabsContent>

              {/* READINGS: inputs + scan */}
              <TabsContent value="readings" className="mt-6 space-y-6">
                <div className="text-sm text-muted-foreground">
                  Edit any value, or simulate a phone-based camera scan. Everything else updates live.
                </div>
                <ReadingsPanel state={state} />
              </TabsContent>

              {/* PLAN: counterfactuals + ROI + weekly plan */}
              <TabsContent value="plan" className="mt-6 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Three futures, side by side
                  </h3>
                  <Counterfactuals state={state} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Actions ranked by ROI
                  </h3>
                  <RoiActions state={state} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Week-by-week prep plan
                  </h3>
                  <PlanViewer state={state} />
                </div>
              </TabsContent>

              {/* DETAILS: full gap table + context */}
              <TabsContent value="details" className="mt-6 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Gap analysis</h3>
                  <GapAnalysis state={state} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Why soil matters</h3>
                  <ContextStats />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
