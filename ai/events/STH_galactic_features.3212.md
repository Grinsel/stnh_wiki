# STH_galactic_features.3212

- **Type:** Event
- **ID:** `STH_galactic_features.3212`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3212](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3212)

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

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 180
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 55
- Is player-controlled
- Is a normal country
- **None of these:**
  - Country flag *"social_event_cooldown"* is set
  - Country flag *"undine_vanguard"* is set
  - Country flag *"pralor_auxiliary"* is set
  - Country flag *"cravic_imperative"* is set
  - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_galactic_features.3200](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3200.md) (random delay up to 360 days)
  - **50:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3200.md) (`STH_galactic_features.3200`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_galactic_features.3212`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3212.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.3212`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3212.md) <- **this event**
- depth 1: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3200.md) (`STH_galactic_features.3200`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
