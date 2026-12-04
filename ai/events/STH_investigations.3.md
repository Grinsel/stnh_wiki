# STH_investigations.3

- **Type:** Event
- **ID:** `STH_investigations.3`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.3](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_investigation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 5`
      - **The leader:**
        - Is Hero: **yes**
    - **Modifier:**
      - `factor = 2`
      - **The leader:**
        - Leader Class: Scientist
    - Trigger event [STH_investigations.4](https://www.stnewhorizons.org/ai/events/STH_investigations.4.md) after 4 days
  - **10:**
    - **Modifier:**
      - `factor = 2`
      - **The leader:**
        - Is Hero: **yes**
    - Trigger event [STH_investigations.5](https://www.stnewhorizons.org/ai/events/STH_investigations.5.md) after 4 days
  - **5:**
    - **Modifier:**
      - `factor = 0`
      - Ship size is **Science Ship**
    - Trigger event [STH_investigations.6](https://www.stnewhorizons.org/ai/events/STH_investigations.6.md) after 4 days
  - **5:**
    - Trigger event [STH_investigations.7](https://www.stnewhorizons.org/ai/events/STH_investigations.7.md) after 4 days

## Triggers (4)

Events this event fires:

- [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.4.md) (`STH_investigations.4`) - from the event's own effects (not a specific option)
- [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.5.md) (`STH_investigations.5`) - from the event's own effects (not a specific option)
- [Ambush in the Nebula](https://www.stnewhorizons.org/ai/events/STH_investigations.6.md) (`STH_investigations.6`) - from the event's own effects (not a specific option)
- [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.7.md) (`STH_investigations.7`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md) <- **this event**
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.4.md) (`STH_investigations.4`)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.5.md) (`STH_investigations.5`)
- depth 1: [Ambush in the Nebula](https://www.stnewhorizons.org/ai/events/STH_investigations.6.md) (`STH_investigations.6`)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.7.md) (`STH_investigations.7`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
