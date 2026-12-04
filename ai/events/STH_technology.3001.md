# STH_technology.3001

- **Type:** Event
- **ID:** `STH_technology.3001`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3001](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3001)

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
  - **20:**
    - Trigger event [STH_technology.3010](https://www.stnewhorizons.org/ai/events/STH_technology.3010.md)
  - **10:**
    - Trigger event [STH_technology.3011](https://www.stnewhorizons.org/ai/events/STH_technology.3011.md)
  - **25:**
    - Trigger event [STH_technology.3012](https://www.stnewhorizons.org/ai/events/STH_technology.3012.md)
  - **20:**
    - Trigger event [STH_technology.3013](https://www.stnewhorizons.org/ai/events/STH_technology.3013.md)
  - **20:**
    - Trigger event [STH_technology.3014](https://www.stnewhorizons.org/ai/events/STH_technology.3014.md)
  - **5:**
    - Trigger event [STH_technology.3015](https://www.stnewhorizons.org/ai/events/STH_technology.3015.md)

## Triggered By (1)

Events that fire this event:

- [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md) - via its own effects (not a specific option)

## Triggers (6)

Events this event fires:

- [Navigation Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3010.md) (`STH_technology.3010`) - from the event's own effects (not a specific option)
- [Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3011.md) (`STH_technology.3011`) - from the event's own effects (not a specific option)
- [Drive Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3012.md) (`STH_technology.3012`) - from the event's own effects (not a specific option)
- [Systems Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3013.md) (`STH_technology.3013`) - from the event's own effects (not a specific option)
- [Thrusters Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3014.md) (`STH_technology.3014`) - from the event's own effects (not a specific option)
- [Ship Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3015.md) (`STH_technology.3015`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md)
- depth 1: [`STH_technology.3001`](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md) <- **this event**
- depth 2: [Navigation Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3010.md) (`STH_technology.3010`)
- depth 2: [Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3011.md) (`STH_technology.3011`)
- depth 2: [Drive Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3012.md) (`STH_technology.3012`)
- depth 2: [Systems Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3013.md) (`STH_technology.3013`)
- depth 2: [Thrusters Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3014.md) (`STH_technology.3014`)
- depth 2: [Ship Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3015.md) (`STH_technology.3015`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
