# STH_quadrant_isolation.1

- **Type:** Event
- **ID:** `STH_quadrant_isolation.1`
- **Listed in:** [Events > STH_quadrant_isolation](https://www.stnewhorizons.org/ai/events/groups/sth-quadrant-isolation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_quadrant_isolation&selectedEvent=STH_quadrant_isolation.1](https://www.stnewhorizons.org/events.html?namespace=STH_quadrant_isolation&selectedEvent=STH_quadrant_isolation.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_quadrant_isolation` (faction: q, category: misc, 8 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_quadrant_isolation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Global flag *"sth_quadrant_contact_isolation_mode"* is set
  - **Not:** Global flag *"sth_quadrant_contact_isolation_initialized"* is set
- **Then do:**
  - Set global flag *"sth_quadrant_contact_isolation_initialized"*
  - Trigger event [STH_quadrant_isolation.7](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.7.md)
  - Trigger event [STH_quadrant_isolation.3](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.3.md)
  - Trigger event [STH_quadrant_isolation.5](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.5.md)

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 1 "Start Game."

## Triggers (3)

Events this event fires:

- [`STH_quadrant_isolation.3`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.3.md) - from the event's own effects (not a specific option)
- [`STH_quadrant_isolation.5`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.5.md) - from the event's own effects (not a specific option)
- [`STH_quadrant_isolation.7`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.7.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`STH_quadrant_isolation.1`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.1.md) <- **this event**

## Flags set by this event

`sth_quadrant_contact_isolation_initialized`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
