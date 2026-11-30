# Data

## What this is

The facility figures in `facilities.csv` are an illustrative demo dataset. They are not real clinic records. They exist to prove the ranking, the planner and the impact maths work end to end.

Do not present them as measured data in the submission. The deck and the form must call them illustrative.

## Why illustrative

The case study gives no named company and no dataset. Teams source and document their own data. With a one day build and teammates handicapped, we built the logic first on a clear demo set, and left the field log in the app so real observations can replace it, one row at a time, credited by name.

## Benchmark sources used for the rules

These public sources shaped the thresholds, not the facility numbers:

* WHO guidance on essential medicines and stock management: stock out risk rises sharply under 7 days of stock left, and expiry within 30 days needs a use first or move decision.
* SDG 12 targets 12.4, 12.5 and 12.7: cut waste release, cut waste through prevention and reuse, and buy responsibly.
* Published health supply waste practice: expired stock is a disposal cost and a lost care cost at the same time, so the planner counts both units saved and procurement avoided.

If a judge asks for the source of a threshold, point to this file and to `docs/impact-assessment.md`. If a teammate adds a real observation, add it to the field log, download the CSV, and replace the matching demo row with a note on who observed it and when.

## Fields

* stock_out_risk, 0 to 100. Higher means fewer days of stock left.
* expiry_waste_risk, 0 to 100. Higher means more units expiring in 30 days.
* patient_pressure, 0 to 100. Higher means demand is closer to capacity.
* cold_chain_risk, 0 to 100. Higher means more temperature sensitive stock at risk.
* days_of_stock_left. Days until the top item runs out at current use.
* top_item and top_item_units_expiring_30d. The item driving the next action for that facility.
