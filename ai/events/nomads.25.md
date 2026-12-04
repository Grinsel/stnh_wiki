# nomads.25

- **Type:** Event
- **ID:** `nomads.25`
- **Listed in:** [Events > nomads](https://www.stnewhorizons.org/ai/events/groups/nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.25](https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nomads` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_events_1.txt`

## Trigger Conditions

The event can only fire if:

- Is Nomadic: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"visited_systems_nomad"* = 1

## Triggered By (2)

Events that fire this event:

- [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md) - via its own effects (not a specific option)
- [`sth_voth_great_journey.20`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.20.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md)
- depth 11: [`nomads.25`](https://www.stnewhorizons.org/ai/events/nomads.25.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
