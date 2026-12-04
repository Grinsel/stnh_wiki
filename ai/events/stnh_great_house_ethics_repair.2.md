# stnh_great_house_ethics_repair.2

- **Type:** Event
- **ID:** `stnh_great_house_ethics_repair.2`
- **Listed in:** [Events > stnh_great_house_ethics_repair](https://www.stnewhorizons.org/ai/events/groups/stnh-great-house-ethics-repair.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=stnh_great_house_ethics_repair&selectedEvent=stnh_great_house_ethics_repair.2](https://www.stnewhorizons.org/events.html?namespace=stnh_great_house_ethics_repair&selectedEvent=stnh_great_house_ethics_repair.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `stnh_great_house_ethics_repair` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_great_house_ethics_repair_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country type is **Great House**
  - Trigger event [stnh_great_house_ethics_repair.1](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.1.md)

## Triggers (1)

Events this event fires:

- [`stnh_great_house_ethics_repair.1`](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.1.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`stnh_great_house_ethics_repair.2`](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.2.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`stnh_great_house_ethics_repair.2`](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.2.md) <- **this event**
- depth 1: [`stnh_great_house_ethics_repair.1`](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.1.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
