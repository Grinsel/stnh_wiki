# STH_quadrant_isolation.2

- **Type:** Event
- **ID:** `STH_quadrant_isolation.2`
- **Listed in:** [Events > STH_quadrant_isolation](https://www.stnewhorizons.org/ai/events/groups/sth-quadrant-isolation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_quadrant_isolation&selectedEvent=STH_quadrant_isolation.2](https://www.stnewhorizons.org/events.html?namespace=STH_quadrant_isolation&selectedEvent=STH_quadrant_isolation.2)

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

- **For every country:**
  - **Where:**
    - **Any one of:**
      - **All of:**
        - Country flag *"gamma_empire"* is set
        - **Not:** Global flag *"bajoran_wormhole_discovered"* is set
        - **None of the following:**
          - Years passed: at least 200
      - **All of:**
        - Country flag *"delta_empire"* is set
        - **None of the following:**
          - Years passed: at least 190
    - Has communications with The root scope
  - Remember this as target *"sth_quadrant_isolation_target"*
  - Remove Communications: Root
  - **The root scope:**
    - Remove Communications: Event Target:Sth Quadrant Isolation Target

## Triggered By (1)

Events that fire this event:

- [`STH_quadrant_isolation.7`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.7.md) - via its own effects (not a specific option)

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`STH_quadrant_isolation.1`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.1.md)
- depth 11: [`STH_quadrant_isolation.7`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.7.md)
- depth 12: [`STH_quadrant_isolation.2`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.2.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
