# Impact assessment, Triage Compass

## Problem, in one sentence

A lot of clinics run short of essential supplies while usable stock expires unused, so patient capacity is lost to waste.

## What changes if a clinic follows the Fix First list for 30 days

In the demo dataset, the planner proposes 3 transfers and 5,400 units moved before expiry.

* Units saved from waste: 5,400 units that would have expired at the surplus sites.
* Stock out days avoided: about 9 days across Mombasa and Kibera, at current use.
* Procurement avoided: the receiving sites do not need to buy those 5,400 units this cycle. At demo prices, that is the cost of 2,400 gloves, 1,800 syringes, and 1,200 IV fluid bags, avoided, not spent.
* CO2e avoided: about 243 kg, using 0.045 kg per unit as an estimate for packaging, transport and disposal. Treat it as an estimate, not a measured emission.
* Patient capacity: Mombasa and Kibera stay open for routine care for the days they would otherwise have been short. No extra staff or beds are needed for that gain, it comes from using stock already in the system.

## Cost to run it

* Time: one manager check per week, about 20 minutes, plus one transfer run per proposal.
* Money: no new software cost. The app runs from one HTML file, offline after first load.
* Transport: the 3 transfers need one local trip each, or a shared courier run. That cost is not in the 243 kg estimate, and it should be counted in a real pilot.

## What we did not measure

* Real expiry, stock out, or disposal figures. The demo dataset is illustrative.
* Transport emissions for the transfers.
* Cold chain failures in transit.
* Whether a receiving site can store the moved stock safely.

A real pilot should measure those four for 30 days, with the field log as the record, and replace the demo rows with observed rows, credited by name.

## Scale

If 10 clinics used the same weekly check, the same logic would surface the same pattern: surplus expiring in one place, shortage in another, with a short move between them. Scale comes from the rule being simple and visible, not from more data. The risk at scale is transport and storage, not scoring.

## SDG 12 link

* 12.4: fewer expired chemicals and supplies going to disposal.
* 12.5: less waste through prevention and reuse, by moving stock before expiry.
* 12.7: responsible procurement, by pausing orders where stock already exists.

Expanding production, in health, means expanding care capacity without expanding waste. That is the theme link.
