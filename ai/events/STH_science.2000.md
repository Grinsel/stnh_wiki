# STH_science.2000

- **Type:** Event
- **ID:** `STH_science.2000`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.2000](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_science_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country type is **Science Ship**
  - Country flag *"romulan_science_country_for:@Root"* is set
- **None of these:**
  - Country flag *"naval_science_diplomacy_engaged"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Country flag *"romulan_science_country"* is set
- **Then do:**
  - Trigger event [STH_science.2010](https://www.stnewhorizons.org/ai/events/STH_science.2010.md)

## Triggers (1)

Events this event fires:

- [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 9: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)
- depth 10: [`STH_science.1`](https://www.stnewhorizons.org/ai/events/STH_science.1.md)
- depth 11: [Romulan Ministry of Science](https://www.stnewhorizons.org/ai/events/STH_science.2010.md) (`STH_science.2010`)
- depth 12: [`STH_science.2000`](https://www.stnewhorizons.org/ai/events/STH_science.2000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
