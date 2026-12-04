# STH_kazon_mechanics.10

- **Type:** Event
- **ID:** `STH_kazon_mechanics.10`
- **Listed in:** [Events > STH_kazon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-kazon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kazon_mechanics&selectedEvent=STH_kazon_mechanics.10](https://www.stnewhorizons.org/events.html?namespace=STH_kazon_mechanics&selectedEvent=STH_kazon_mechanics.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kazon_mechanics` (faction: kazon, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_kazon_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Species:**
  - **Where:**
    - Species class is **Humanoid**
  - **Set Citizenship Type:**
    - Type: Slaves
    - Empire: Root.Owner

## Triggered By (1)

Events that fire this event:

- [`sth_start.10`](https://www.stnewhorizons.org/ai/events/sth_start.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_start.10`](https://www.stnewhorizons.org/ai/events/sth_start.10.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_start.10`](https://www.stnewhorizons.org/ai/events/sth_start.10.md)
- depth 1: [`STH_kazon_mechanics.10`](https://www.stnewhorizons.org/ai/events/STH_kazon_mechanics.10.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
