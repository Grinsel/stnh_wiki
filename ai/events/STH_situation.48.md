# STH_situation.48

- **Type:** Event
- **ID:** `STH_situation.48`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.48](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.48)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_situation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"dominion_war_situation_target"*
- **Start Situation:**
  - Type: The Gamma Quadrant.
  - **Effect:**
    - **If the following is true:**
      - **The owner:**
        - Canon Mode Activated: **no**
    - **Then do:**
      - +10 Add Situation Progress

## Triggered By (1)

Events that fire this event:

- [`STH_situation.47`](https://www.stnewhorizons.org/ai/events/STH_situation.47.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_situation.47`](https://www.stnewhorizons.org/ai/events/STH_situation.47.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_situation.47`](https://www.stnewhorizons.org/ai/events/STH_situation.47.md)
- depth 1: [`STH_situation.48`](https://www.stnewhorizons.org/ai/events/STH_situation.48.md) <- **this event**

## Flags set by this event

`dominion_war_situation_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
