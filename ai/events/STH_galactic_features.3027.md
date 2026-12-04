# STH_galactic_features.3027

- **Type:** Event
- **ID:** `STH_galactic_features.3027`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3027](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3027)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_features_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"generations_pick_again"* is set
- **Then do:**
  - Trigger event [STH_galactic_features.3028](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3028.md)
- **If the following is true:**
  - **Not:** Country flag *"generations_pick_again"* is set
- **Then do:**
  - Set country flag *"generations_pick_again"*
  - Trigger event [STH_galactic_features.3029](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3029.md)

## Triggers (2)

Events this event fires:

- [Failed to Reach Soran in Time](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3028.md) (`STH_galactic_features.3028`) - from the event's own effects (not a specific option)
- [Wrong Choice of Planet](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3029.md) (`STH_galactic_features.3029`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_features.3027`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3027.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.3027`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3027.md) <- **this event**
- depth 1: [Failed to Reach Soran in Time](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3028.md) (`STH_galactic_features.3028`)
- depth 1: [Wrong Choice of Planet](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3029.md) (`STH_galactic_features.3029`)

## Flags set by this event

`generations_pick_again`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
