# STH_tng.19

- **Type:** Event
- **ID:** `STH_tng.19`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.19](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Neutral Zone**
- Country flag *"tng_neutral_zone"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country type is **Neutral Zone**
  - Trigger event [STH_tng.20](https://www.stnewhorizons.org/ai/events/STH_tng.20.md) after 7 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

## Triggers (1)

Events this event fires:

- [`STH_tng.20`](https://www.stnewhorizons.org/ai/events/STH_tng.20.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tng.19`](https://www.stnewhorizons.org/ai/events/STH_tng.19.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tng.19`](https://www.stnewhorizons.org/ai/events/STH_tng.19.md) <- **this event**
- depth 1: [`STH_tng.20`](https://www.stnewhorizons.org/ai/events/STH_tng.20.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
