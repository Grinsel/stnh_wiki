# STH_galactic_features.100

- **Type:** Event
- **ID:** `STH_galactic_features.100`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.100](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.100)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_galactic_features_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"altamidStart"* is set
- Are Story Events Allowed: **yes**
- Has Tng Era Scenario: **no**
- Years passed: more than 10
- **The owner:**
  - Is an Earth story empire
- **The fleet:**
  - Fleet flag *"USS_Franklin"* is set OR Fleet flag *"ISS_Franklin"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Gain trait: **Immortal**
  - Gain trait: **Unyielding**
  - Remember this globally as target *"altamidLeader"*
  - Exile leader as: altamidLeader
- **The fleet:**
  - Delete Fleet: This
- Set global flag *"altamidStart"*
- **The owner:**
  - Trigger event [STH_galactic_features.102](https://www.stnewhorizons.org/ai/events/STH_galactic_features.102.md)
  - Trigger event [STH_galactic_features.103](https://www.stnewhorizons.org/ai/events/STH_galactic_features.103.md) after 18000 days (random delay up to 3600 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_first_time`

## Triggers (2)

Events this event fires:

- [Starship Lost](https://www.stnewhorizons.org/ai/events/STH_galactic_features.102.md) (`STH_galactic_features.102`) - from the event's own effects (not a specific option)
- [`STH_galactic_features.103`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.103.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.100.md) <- **this event**
- depth 1: [Starship Lost](https://www.stnewhorizons.org/ai/events/STH_galactic_features.102.md) (`STH_galactic_features.102`)
- depth 1: [`STH_galactic_features.103`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.103.md)

## Flags set by this event

`altamidStart`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
