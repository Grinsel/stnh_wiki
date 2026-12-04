# STH_galactic_features.3053

- **Type:** Event
- **ID:** `STH_galactic_features.3053`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3053](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3053)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Trigger Conditions

The event can only fire if:

- Is at peace
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **55:**
  - **45:**
    - Trigger event [STH_galactic_features.3054](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3054.md) after 10 days (random delay up to 60 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_galactic_features.3054`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3054.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_galactic_features.3053`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3053.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.3053`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3053.md) <- **this event**
- depth 1: [`STH_galactic_features.3054`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3054.md)
- depth 2: [Shore Leave](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3050.md) (`STH_galactic_features.3050`)
- depth 2: [Shore Leave](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3056.md) (`STH_galactic_features.3056`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
