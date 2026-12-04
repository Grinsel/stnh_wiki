# STH_tomed.38

- **Type:** Event
- **ID:** `STH_tomed.38`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.38](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.38)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tomed_incident_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Declare War:**
    - **Target:** event_target:united_federation_of_planets
    - Attacker War Goal: Wg Demilitarisation
    - Name: Romulan-Federation Tomed Incident

## Triggered By (1)

Events that fire this event:

- [Treaty Rejected](https://www.stnewhorizons.org/ai/events/STH_tomed.37.md) (`STH_tomed.37`) - via option 1 "An uncertain future."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)
- depth 12: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) (`STH_tomed.34`)
- depth 13: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`)
- depth 14: [Treaty Rejected](https://www.stnewhorizons.org/ai/events/STH_tomed.37.md) (`STH_tomed.37`)
- depth 15: [`STH_tomed.38`](https://www.stnewhorizons.org/ai/events/STH_tomed.38.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
