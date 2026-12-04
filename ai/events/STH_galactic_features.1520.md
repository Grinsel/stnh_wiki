# STH_galactic_features.1520

- **Type:** Event
- **ID:** `STH_galactic_features.1520`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1520](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1520)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Trigger Conditions

The event can only fire if:

- The star system exists
- **The star system:**
  - Star flag *"rubicun"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "edo god country" exists
  - **Target "edo god country":**
    - **For any owned fleet where:**
      - Fleet flag *"edo_god_fleet"* is set
    - **Not:** Is Hostile: Root.Owner
    - **Not:** Has communications with The root scope -> The owner
- **Then do:**
  - **The owner:**
    - Trigger event [STH_galactic_features.1521](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1521.md)
- **Otherwise, if:**
  - Target "edo god country" exists
  - **Target "edo god country":**
    - **For any owned fleet where:**
      - Fleet flag *"edo_god_fleet"* is set
    - **Not:** Is Hostile: Root.Owner
    - Has communications with The root scope -> The owner
- **Then do:**
  - **The owner:**
    - Trigger event [STH_galactic_features.1525](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1525.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_building_starbase_outpost`

## Triggers (2)

Events this event fires:

- [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1521.md) (`STH_galactic_features.1521`) - from the event's own effects (not a specific option)
- [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1525.md) (`STH_galactic_features.1525`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.1520`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1520.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.1520`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1520.md) <- **this event**
- depth 1: [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1521.md) (`STH_galactic_features.1521`)
- depth 1: [Rubicun Guardian](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1525.md) (`STH_galactic_features.1525`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
