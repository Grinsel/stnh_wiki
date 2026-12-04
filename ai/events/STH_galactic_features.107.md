# STH_galactic_features.107

- **Type:** Event
- **ID:** `STH_galactic_features.107`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.107](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.107)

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

- FROM exists
- Target "altamidPlayerCountry" exists
- **FROM:**
  - Country type is **Altamid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "altamidPlayerCountry":**
  - Trigger event [STH_galactic_features.108](https://www.stnewhorizons.org/ai/events/STH_galactic_features.108.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [The Swarm](https://www.stnewhorizons.org/ai/events/STH_galactic_features.108.md) (`STH_galactic_features.108`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_galactic_features.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.107.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.107.md) <- **this event**
- depth 1: [The Swarm](https://www.stnewhorizons.org/ai/events/STH_galactic_features.108.md) (`STH_galactic_features.108`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
