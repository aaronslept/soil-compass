
# SoilCompass — MVP Plan

A single-page, Apple-minimal soil intelligence dashboard. Light off-white background, soil-brown + sage-green accents, generous whitespace, SF-style typography (Inter), subtle dividers, no heavy shadows. All data is fabricated and lives in static TypeScript files — no backend.

## Visual & UX direction

- **Background**: warm off-white (`#FBFAF7`), surfaces in pure white.
- **Accents**: soil brown (`#6B4E2E`), sage green (`#5C7A52`), muted clay (`#B97A56`), with semantic green/amber/red for readiness states.
- **Type**: Inter, large hero numerics, tight tracking on headlines, ample line-height on body.
- **Motion**: gentle fades, smooth number transitions, soft section reveals on scroll. Nothing flashy.
- **Layout**: one long scrolling page, full-width with a centered max-width column. A slim sticky top bar shows the app name on the left and the live Readiness score on the right, so judges always see the headline metric while scrolling.

## Page structure (top to bottom)

Each section is its own visual "card band" with a quiet section label, a headline, and the controls/output.

1. **Hero**
   - "SoilCompass" wordmark, one-line tagline, and a soft animated gradient blob in earthy tones.
   - Subtle scroll cue.

2. **Scenario selection** *(feature 1)*
   - Four large selectable tiles: Depleted corn field, Waterlogged backyard clay, Average raised bed, Healthy managed soil.
   - Selecting a scenario hydrates all readings, the 30-day trend, and shows the scenario's short user story underneath.

3. **Crop selection** *(feature 2)*
   - Horizontal row of crop chips with simple line icons: corn, tomatoes, wheat, rice, guava, lemon, chilli.
   - Selected crop reveals its target ranges in a compact spec strip (pH, N, moisture, drainage, OM, EC, SBAI).

4. **Planting timeline** *(feature 3)*
   - Single elegant slider: "Days until I want to plant" (1–90).
   - Live label compares user days vs. ideal prep window for the chosen crop ("Tight", "Comfortable", "Plenty of time").

5. **Soil readings** *(features 4 + 5)*
   - 8 minimalist numeric inputs with steppers: pH, nitrogen, moisture, drainage, organic matter, conductivity, temperature, CO₂ activity.
   - Pre-filled from the chosen scenario; user can edit any value.
   - "Simulate camera scan" button — runs a 1.5s shimmer, then overrides soil type, OM, drainage, pH with a result card showing estimated values + a confidence percentage.

6. **Soil Biological Age Index (SBAI)** *(feature 6)*
   - Big circular gauge (0–100) with a calm color ramp.
   - Sub-text explains which inputs drove the score (temperature, moisture, CO₂, OM, drainage, EC).

7. **30-day biological trend** *(feature 7)*
   - Minimal line chart of CO₂ + moisture over 30 days from the scenario.
   - One-word verdict pill: *Improving* / *Stable* / *Declining* with a short rationale.

8. **Crop gap analysis** *(feature 8)*
   - Clean table-style list, one row per metric: current value, target range, status pill (Ready / Below / Above), and a thin progress bar showing how close current is to ideal midpoint.

9. **Readiness, Yield, Risk, Decision** *(features 9–12)*
   - Four large stat cards in a row:
     - **Readiness score** (0–100) — factors gaps, crop sensitivity, available days, biological trend.
     - **Yield index** (baseline 100) with delta arrow.
     - **Risk rating** — Low / Moderate / High pill.
     - **Planting decision** — Plant on schedule / Prepare aggressively / Delay planting, with an icon.

10. **Primary constraint + explainable risk** *(features 13 + 14)*
    - A single hero callout: "Primary constraint: Drainage" with a one-line cause.
    - Underneath, a short bulleted list of human-readable reasons feeding the risk score.

11. **Missed-window alert** *(feature 15)*
    - Amber-tinted banner that appears only when relevant: "You have ~20 days before drainage becomes the dominant planting-window risk."

12. **Counterfactual simulation** *(feature 16)*
    - Three side-by-side comparison cards: **Do nothing**, **Fix top constraint**, **Follow full plan**.
    - Each shows readiness, yield index, risk pill, and a one-sentence explanation. The selected/best option gets a subtle highlight ring.

13. **ROI-ranked actions** *(feature 17)*
    - Vertical list ordered by expected yield-index gain.
    - Each row: action name, constraint affected, cost range, "+X% yield" pill.

14. **Week-by-week preparation plan** *(features 18 + 19)*
    - Left: vertical week timeline (Week 1 … Week N) with phase labels (Baseline → Fix gaps → Stabilize biology → Midpoint retest → Pre-plant check → Plant/Delay). Steps are clickable.
    - Right: detail panel with week number, phase, exact action, affected metric, expected impact, and prev/next buttons.

15. **Real-world context** *(feature 20)*
    - Three quiet stat cards with the source-backed facts (95% of food, 27,000 gallons, 18–20× water retention).
    - Small "Sources" footnote.

16. **Footer**
    - Wordmark, "Demo data — for illustration only" disclaimer, year.

## Data model (static TS files in `src/data/`)

- `scenarios.ts` — 4 scenarios, each with baseline readings, 30-day CO₂/moisture arrays, and a user story.
- `crops.ts` — 7 crops, each with target ranges per metric, sensitivity weights, and ideal prep window in days.
- `actions.ts` — catalog of interventions with constraint tag, cost range, and yield-index impact.
- `context.ts` — the three real-world stats with source labels.

## Calculation logic (pure functions in `src/lib/soil/`)

- `sbai.ts` — weighted score from temp, moisture, CO₂, OM, drainage, EC.
- `trend.ts` — slope of last-30-day CO₂/moisture → improving/stable/declining.
- `gaps.ts` — per-metric distance from target range → status + progress.
- `readiness.ts` — combines gaps, crop sensitivity, days available, trend.
- `yield.ts` — readiness + trend → yield index around 100.
- `risk.ts` — severity × sensitivity → Low/Moderate/High + reason list.
- `constraint.ts` — picks single biggest bottleneck.
- `counterfactual.ts` — recomputes readiness/yield/risk for the three futures.
- `roi.ts` — ranks actions by expected yield gain ÷ midpoint cost.
- `plan.ts` — generates the week-by-week steps from chosen crop, days available, and top gaps.

All sections re-derive from a single Zustand-style state object (scenario, crop, days, readings) so editing any input live-updates every downstream card.

## Routing

- `/` — the full SoilCompass dashboard (single scrolling page).
- `/about` — short "What is SoilCompass" page with the project's premise and the real-world context section reused. Each route gets its own `head()` metadata (title, description, og:title, og:description).

## Out of scope (v1)

- No auth, no database, no persistence between reloads.
- No real sensor or camera integration — the scan is a simulated animation.
- No multi-language, no print/export.

Once you approve, I'll scaffold the data files, calculation library, and section components, then wire them into a single polished dashboard route.
