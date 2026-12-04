# STH_investigations.9

- **Type:** Event
- **ID:** `STH_investigations.9`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.9](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.9)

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
    - Trigger event [STH_investigations.10](https://www.stnewhorizons.org/ai/events/STH_investigations.10.md) after 4 days
  - **10:**
    - **Modifier:**
      - `factor = 2`
      - **The leader:**
        - Is Hero: **yes**
    - Trigger event [STH_investigations.11](https://www.stnewhorizons.org/ai/events/STH_investigations.11.md) after 4 days
  - **5:**
    - Trigger event [STH_investigations.12](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) after 4 days
  - **5:**
    - Trigger event [STH_investigations.13](https://www.stnewhorizons.org/ai/events/STH_investigations.13.md) after 4 days

## Triggers (4)

Events this event fires:

- [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.10.md) (`STH_investigations.10`) - from the event's own effects (not a specific option)
- [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.11.md) (`STH_investigations.11`) - from the event's own effects (not a specific option)
- [Ship being pulled into Black Hole](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) (`STH_investigations.12`) - from the event's own effects (not a specific option)
- [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.13.md) (`STH_investigations.13`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md) <- **this event**
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.10.md) (`STH_investigations.10`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.11.md) (`STH_investigations.11`)
- depth 1: [Ship being pulled into Black Hole](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) (`STH_investigations.12`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.13.md) (`STH_investigations.13`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_investigations.14.md) (`STH_investigations.14`)
- depth 2: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_investigations.15.md) (`STH_investigations.15`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
