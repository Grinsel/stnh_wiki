# diplomatic.1005

- **Type:** Event
- **ID:** `diplomatic.1005`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1005](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.1005)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `diplomatic_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "exercise neighbor":**
  - Trigger event [diplomatic.1006](https://www.stnewhorizons.org/ai/events/diplomatic.1006.md) after 10 days (random delay up to 5 days)

## Triggers (1)

Events this event fires:

- [Naval Activity in \[exercise_system.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.1006.md) (`diplomatic.1006`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`diplomatic.1005`](https://www.stnewhorizons.org/ai/events/diplomatic.1005.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1005`](https://www.stnewhorizons.org/ai/events/diplomatic.1005.md) <- **this event**
- depth 1: [Naval Activity in \[exercise_system.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.1006.md) (`diplomatic.1006`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
