# STH_tng.2

- **Type:** Event
- **ID:** `STH_tng.2`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.2](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **If the following is true:**
    - Is Major Country: **yes**
  - **Then do:**
    - Apply modifier **"TNG Era Major Empire"** for -1 days
  - **If the following is true:**
    - Is Medium Country: **yes**
  - **Then do:**
    - Apply modifier **"TNG Era Medium Empire"** for -1 days
  - **If the following is true:**
    - Is Minor Country: **yes**
  - **Then do:**
    - Apply modifier **"TNG Era Minor Empire"** for -1 days
  - Trigger event [STH_onaction.7080](https://www.stnewhorizons.org/ai/events/STH_onaction.7080.md) after 7 days

## Triggers (1)

Events this event fires:

- [`STH_onaction.7080`](https://www.stnewhorizons.org/ai/events/STH_onaction.7080.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tng.2`](https://www.stnewhorizons.org/ai/events/STH_tng.2.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tng.2`](https://www.stnewhorizons.org/ai/events/STH_tng.2.md) <- **this event**
- depth 1: [`STH_onaction.7080`](https://www.stnewhorizons.org/ai/events/STH_onaction.7080.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
