# STH_MirrorUniverse_tng_event.34

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.34`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.34](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"terran_crossover_mudd"* is set
- FROM exists
- **FROM:**
  - Country flag *"event_mudds_country"* is set
- **FromFromFrom:**
  - Fleet flag *"harry_mudd_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"event_mudds_country"* is set
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"terran_empire"* is set
  - Trigger event [STH_MirrorUniverse_tng_event.35](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.35.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.35.md) (`STH_MirrorUniverse_tng_event.35`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.34`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.34.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_tng_event.34`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.34.md) <- **this event**
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.35.md) (`STH_MirrorUniverse_tng_event.35`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
