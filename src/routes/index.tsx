import { createFileRoute } from "@tanstack/react-router";
import { useSoilState } from "@/hooks/use-soil-state";
import { TopBar } from "@/components/soil/TopBar";
import { Hero } from "@/components/soil/Hero";
import { Section } from "@/components/soil/Section";
import { ScenarioPicker } from "@/components/soil/ScenarioPicker";
import { CropPicker } from "@/components/soil/CropPicker";
import { TimelineSlider } from "@/components/soil/TimelineSlider";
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

        <Section
          id="scenario"
          eyebrow="Step 1"
          title="Choose a soil scenario"
          description="Each scenario loads fabricated readings, a 30-day sensor history, and a short user story."
        >
          <ScenarioPicker state={state} />
        </Section>

        <Section
          id="crop"
          eyebrow="Step 2"
          title="What are you growing?"
          description="Each crop has its own pH, nitrogen, drainage and biology targets. Selecting one updates every downstream calculation."
        >
          <CropPicker state={state} />
        </Section>

        <Section
          id="timeline"
          eyebrow="Step 3"
          title="How long until you plant?"
          description="Compared against the ideal prep window for the chosen crop."
        >
          <TimelineSlider state={state} />
        </Section>

        <Section
          id="readings"
          eyebrow="Step 4"
          title="Your soil readings"
          description="Pre-filled from the scenario. Edit any value, or simulate a phone-based camera scan."
        >
          <ReadingsPanel state={state} />
        </Section>

        <Section
          id="sbai"
          eyebrow="Biology"
          title="Soil Biological Age Index"
          description="A composite score that captures how alive your soil is — the engine behind everything else."
        >
          <SbaiGauge state={state} />
        </Section>

        <Section
          id="trend"
          eyebrow="Last 30 days"
          title="Biological trend"
          description="CO₂ respiration and moisture over the last month classified as improving, stable, or declining."
        >
          <TrendChart state={state} />
        </Section>

        <Section
          id="gaps"
          eyebrow="Crop fit"
          title="Gap analysis"
          description="How each metric compares to your crop's target range, with a per-metric readiness score."
        >
          <GapAnalysis state={state} />
        </Section>

        <Section
          id="outcome"
          eyebrow="The verdict"
          title="Readiness, yield, risk, decision"
          description="The four headline numbers — derived from gaps, sensitivity, available time, and trend."
        >
          <OutcomeCards state={state} />
        </Section>

        <Section
          id="constraint"
          eyebrow="Why"
          title="The single biggest bottleneck"
          description="Severity weighted by your crop's sensitivity, plus the human-readable reasons behind the risk score."
        >
          <ConstraintCallout state={state} />
        </Section>

        <Section
          id="counterfactuals"
          eyebrow="What if"
          title="Three futures, side by side"
          description="The strongest signal for whether intervention is worth it: do nothing vs. fix the top constraint vs. follow the full plan."
        >
          <Counterfactuals state={state} />
        </Section>

        <Section
          id="roi"
          eyebrow="What to do"
          title="Actions ranked by ROI"
          description="Cost vs. expected yield-index gain, weighted by your crop's sensitivity to each constraint."
        >
          <RoiActions state={state} />
        </Section>

        <Section
          id="plan"
          eyebrow="The schedule"
          title="Week-by-week preparation plan"
          description="Click any week to see the exact action, the metric it affects, and the expected impact."
        >
          <PlanViewer state={state} />
        </Section>

        <Section
          id="context"
          eyebrow="Why soil matters"
          title="Real-world context"
          description="The reason this exists. Source-backed public statistics, no fabrication."
        >
          <ContextStats />
        </Section>
      </main>

      <Footer />
    </div>
  );
}
