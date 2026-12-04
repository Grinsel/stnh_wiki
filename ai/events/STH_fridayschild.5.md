# STH_fridayschild.5

- **Type:** Event
- **ID:** `STH_fridayschild.5`
- **Listed in:** [Events > STH_fridayschild](https://www.stnewhorizons.org/ai/events/groups/sth-fridayschild.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.5](https://www.stnewhorizons.org/events.html?namespace=STH_fridayschild&selectedEvent=STH_fridayschild.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fridayschild` (faction: generic, category: anomaly, 9 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_anomaly_FridaysChild.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 5`
      - Country flag *"fridays_child_1"* is set
    - Trigger event [STH_fridayschild.6](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) after 1 days
  - **10:**
    - Trigger event [STH_fridayschild.7](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`) - via option 1 "Attempt to help the child."

## Triggers (2)

Events this event fires:

- [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`) - from the event's own effects (not a specific option)
- [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md)
- depth 1: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`)
- depth 2: [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)
- depth 2: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`)
- depth 2: [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`)
- depth 2: [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`)
- depth 3: [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md) <- **this event**
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`)
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`)
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`)
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
