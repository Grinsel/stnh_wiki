# STH_technology.3021

- **Type:** Event
- **ID:** `STH_technology.3021`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3021](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3021)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - Trigger event [STH_technology.3022](https://www.stnewhorizons.org/ai/events/STH_technology.3022.md)
  - **40:**
    - Trigger event [STH_technology.3023](https://www.stnewhorizons.org/ai/events/STH_technology.3023.md)
  - **20:**
    - Trigger event [STH_technology.3024](https://www.stnewhorizons.org/ai/events/STH_technology.3024.md)
  - **30:**
    - Trigger event [STH_technology.3025](https://www.stnewhorizons.org/ai/events/STH_technology.3025.md)

## Triggered By (1)

Events that fire this event:

- [`STH_technology.3020`](https://www.stnewhorizons.org/ai/events/STH_technology.3020.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Warp Drive Overload - Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3022.md) (`STH_technology.3022`) - from the event's own effects (not a specific option)
- [Warp Drive Overload - Warp Drive](https://www.stnewhorizons.org/ai/events/STH_technology.3023.md) (`STH_technology.3023`) - from the event's own effects (not a specific option)
- [Warp Drive Overload - Major Power loss!](https://www.stnewhorizons.org/ai/events/STH_technology.3024.md) (`STH_technology.3024`) - from the event's own effects (not a specific option)
- [Warp Drive Overload](https://www.stnewhorizons.org/ai/events/STH_technology.3025.md) (`STH_technology.3025`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_technology.3020`](https://www.stnewhorizons.org/ai/events/STH_technology.3020.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3020`](https://www.stnewhorizons.org/ai/events/STH_technology.3020.md)
- depth 1: [`STH_technology.3021`](https://www.stnewhorizons.org/ai/events/STH_technology.3021.md) <- **this event**
- depth 2: [Warp Drive Overload - Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3022.md) (`STH_technology.3022`)
- depth 2: [Warp Drive Overload - Warp Drive](https://www.stnewhorizons.org/ai/events/STH_technology.3023.md) (`STH_technology.3023`)
- depth 2: [Warp Drive Overload - Major Power loss!](https://www.stnewhorizons.org/ai/events/STH_technology.3024.md) (`STH_technology.3024`)
- depth 2: [Warp Drive Overload](https://www.stnewhorizons.org/ai/events/STH_technology.3025.md) (`STH_technology.3025`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
