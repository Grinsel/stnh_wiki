# STH_MirrorUniverse_tng_event.43

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.43`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.43](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.43)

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

- Global flag *"terran_crossover_starfleet_revenge"* is set
- FROM exists
- **FROM:**
  - Country flag *"event_starfleet_prime"* is set
- **FromFromFrom:**
  - Fleet flag *"event_starfleet_prime_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"event_starfleet_prime"* is set
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"terran_empire"* is set
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_MirrorUniverse_tng_event.44](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.44.md) after 1 days
    - **50:**
      - Trigger event [STH_MirrorUniverse_tng_event.45](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.45.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.44.md) (`STH_MirrorUniverse_tng_event.44`) - from the event's own effects (not a specific option)
- [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.45.md) (`STH_MirrorUniverse_tng_event.45`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`)
- depth 2: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`)
- depth 3: [The ISS Defiant](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.48.md) (`STH_MirrorUniverse_tng_event.48`)
- depth 4: [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.44.md) (`STH_MirrorUniverse_tng_event.44`)
- depth 5: [`STH_MirrorUniverse_tng_event.43`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.43.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
