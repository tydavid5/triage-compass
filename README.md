# Triage Compass

![Triage Compass logo](logo.webp)

A lot of clinics run short of essential supplies while usable stock expires unused, so patient capacity is lost to waste.

Triage Compass is the Team 286 entry for the 10Alytics Global Hackathon 2026. It helps a clinic manager see, in one place, where to act first to keep care going while cutting waste.

## The case

Theme: Expanding Production in the Face of Environmental Responsibility

SDG: SDG 12, Responsible Consumption and Production

Track: Health. How can healthcare providers increase patient capacity and improve availability of essential medical supplies while reducing resource wastage, unnecessary procurement and environmental impact.

There is no named company in the case study. Teams source and document their own data. Our facility figures in this repo are an illustrative demo dataset, clearly labelled as such. See `data/README.md` for sources and limits.

## What it does

Open `index.html` in a browser, no build step, no server, no key.

1. It ranks 8 facilities by urgency, with a transparent score you can inspect.
2. It shows why each facility ranks where it does: stock out risk, expiry waste risk, patient pressure, and cold chain risk.
3. It recommends one next action per facility: use first, move it, pause buying it, or restock it.
4. It plans redistribution: surplus stock moves to stocked out sites before it expires.
5. It estimates impact in plain numbers: units saved from waste, stock out days avoided, procurement avoided, and CO2e avoided.
6. It lists use first and pause buying: which stock to consume before it expires, earliest first, and which orders to pause.
7. It plots every facility on a compass, shortage against waste, and shows waste against shortage per facility as paired bars.

Live demo: https://triage-compass.vercel.app. The prototype in this repo is the same app as `index.html`.

## Screenshots

Triage board, with weights, filter chips and sort:

![Triage board](app-board.png)

The compass, shortage against waste:

![The compass](app-compass.png)

Waste against shortage, per facility:

![Waste vs shortage](app-waste.png)

## The scoring rule

The urgency score is a weighted sum, 0 to 100. Higher means act first.

Score equals stock out risk times its weight, plus expiry waste risk times its weight, plus patient pressure times its weight, plus cold chain risk times its weight.

Default weights: stock out 0.35, expiry 0.30, patient pressure 0.20, cold chain 0.15. The sliders on the page change the weights live, and the ranking updates at once. Nothing is a black box. Each facility card shows its four inputs and its score breakdown.

Bands: 70 and above is CRITICAL, 50 to 69 is LOW / EXPIRING, surplus holders at 30 to 49 are SURPLUS / COLD, others are OPTIMAL.

## Redistribution planner

The planner looks for the same item in surplus at one facility and in shortage at another, with expiry within 30 days at the surplus site. It proposes the smallest number of transfers that covers the most stock out days, and it shows the units moved, the stock out days avoided, and the CO2e avoided.

In the demo dataset it proposes 3 transfers, 5,400 units moved, about 9 stock out days avoided, and about 243 kg CO2e avoided. The CO2e factor is 0.045 kg per unit, documented in `docs/impact-assessment.md`. Treat it as an estimate, not a measured emission.

## Data

`data/facilities.csv` holds the 8 demo facilities, with stock, expiry, demand and capacity for each item. `data/README.md` lists the public sources used for the benchmarks, and what is illustrative rather than measured.

Do not present the demo figures as real clinic data. They are here to prove the ranking and planning logic works end to end.

## Impact

See `docs/impact-assessment.md` for the full assessment: what changes if a clinic follows the Fix First list for 30 days, what it costs in time, what it saves in units and procurement, and what we did not measure.

## Deck

`docs/deck.md` is the 12 slide outline for the submission deck. The deck itself is a single PDF, 12 slides maximum, built from that outline.

## Team 286

Team: Matched Team 286, 10Alytics Global Hackathon 2026.

* Steven Nyaga, team lead and submitter
* Taiwo John, builder, prototype, scoring rules and repo
* Team Member 3, validation, name to be confirmed by Steven

This is a team entry, not a solo build. Steven and Team Member 3 are co contributors. See `CONTRIBUTING.md` for how they sign in after the build, including the 2 minute tasks for teammates with limited time or devices.

## Tests

`node test/check-scores.js` recomputes all 8 urgency scores from `data/facilities.csv` at the default weights and checks them, with their bands, against the expected values. No dependencies, Node only. It exits 0 when every check passes.

## How to run it

1. Clone the repo.
2. Open `index.html` in a browser.
3. Change the weights, filter by priority, open a facility card to see its breakdown.
4. Use the planner to see the proposed transfers.
5. Check the use first and pause buying lists before ordering more stock.

No install step. It works offline after the first load.

## How to contribute

See `CONTRIBUTING.md`. Short version: pick a task from the contribution menu, open an issue or a pull request, add your name to the field log, and ask Steven to add you as a collaborator so your commits count under your own name.

## Submission

Deadline: 30 November 2026, 23:59 WAT.

Deliverables in this repo: working prototype (`index.html`), dashboard (in the app), data insights (`data/` plus `docs/impact-assessment.md`), impact assessment (`docs/impact-assessment.md`), and deck outline (`docs/deck.md`, 12 slides maximum). Demo video: maximum 10 MB, link added to the submission form.

## License

MIT. See `LICENSE`.
