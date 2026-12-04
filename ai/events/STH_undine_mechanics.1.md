# STH_undine_mechanics.1

- **Type:** Event
- **ID:** `STH_undine_mechanics.1`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.1](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is a normal country
- **FROM:**
  - Is Undine Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications: FROM
- **FROM:**
  - Establish Communications: Root
- Trigger event [STH_undine_mechanics.3](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.3.md)

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.3.md) (`STH_undine_mechanics.3`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_undine_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.1.md) <- **this event**
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.3.md) (`STH_undine_mechanics.3`)
- depth 2: [Aggressive Cells Detected](https://www.stnewhorizons.org/ai/events/STH_undine_mechanics.7000.md) (`STH_undine_mechanics.7000`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
