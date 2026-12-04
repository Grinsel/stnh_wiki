# STH_MirrorUniverse_tng_event.36

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.36`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.36](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.36)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - +800 Add Experience
  - Remember this globally as target *"terran_crossover_incursion_leader"*
- **The owner:**
  - **Randomly choose one of:**
    - **33:**
      - Set country flag *"terran_crossover_defiant"*
    - **33:**
      - Set country flag *"terran_crossover_deimos"*
    - **33:**
      - Set country flag *"terran_crossover_texas"*
  - Trigger event [STH_MirrorUniverse_tng_event.39](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) after 1 days

## Triggers (1)

Events this event fires:

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md) <- **this event**
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`)
- depth 2: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`)
- depth 2: [Ships follow us through the portal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.41.md) (`STH_MirrorUniverse_tng_event.41`)
- depth 2: [Ambush](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.42.md) (`STH_MirrorUniverse_tng_event.42`)
- depth 3: [The ISS Defiant](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.48.md) (`STH_MirrorUniverse_tng_event.48`)
- depth 3: [The ISS Deimos](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.49.md) (`STH_MirrorUniverse_tng_event.49`)
- depth 3: [The ISS Aledo](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.50.md) (`STH_MirrorUniverse_tng_event.50`)
- depth 4: [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.44.md) (`STH_MirrorUniverse_tng_event.44`)
- depth 4: [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.45.md) (`STH_MirrorUniverse_tng_event.45`)
- depth 4: [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.47.md) (`STH_MirrorUniverse_tng_event.47`)
- depth 5: [`STH_MirrorUniverse_tng_event.43`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.43.md)
- depth 5: [`STH_MirrorUniverse_tng_event.46`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.46.md)

## Flags set by this event

`terran_crossover_defiant`, `terran_crossover_deimos`, `terran_crossover_texas`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
