# STH_control.4

- **Type:** Event
- **ID:** `STH_control.4`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.4](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_control_ai_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"control_stage_2"*
- **The owner:**
  - Set country flag *"ai_crisis_under_attack"*
- **Randomly choose one of:**
  - **33:**
    - Trigger event [STH_control.10](https://www.stnewhorizons.org/ai/events/STH_control.10.md) after 10 days (random delay up to 10 days)
    - *Log: "STH_control.10 Selected"*
  - **33:**
    - Trigger event [STH_control.11](https://www.stnewhorizons.org/ai/events/STH_control.11.md) after 10 days (random delay up to 10 days)
    - *Log: "STH_control.11 Selected"*
  - **33:**
    - Trigger event [STH_control.13](https://www.stnewhorizons.org/ai/events/STH_control.13.md) after 10 days (random delay up to 10 days)
    - *Log: "STH_control.13 Selected"*

## Triggers (3)

Events this event fires:

- [Starbase destroyed!](https://www.stnewhorizons.org/ai/events/STH_control.10.md) (`STH_control.10`) - from the event's own effects (not a specific option)
- [Hostile ships detected and not responding to hails](https://www.stnewhorizons.org/ai/events/STH_control.11.md) (`STH_control.11`) - from the event's own effects (not a specific option)
- [Explosion detected!](https://www.stnewhorizons.org/ai/events/STH_control.13.md) (`STH_control.13`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.4`](https://www.stnewhorizons.org/ai/events/STH_control.4.md) <- **this event**
- depth 1: [Starbase destroyed!](https://www.stnewhorizons.org/ai/events/STH_control.10.md) (`STH_control.10`)
- depth 1: [Hostile ships detected and not responding to hails](https://www.stnewhorizons.org/ai/events/STH_control.11.md) (`STH_control.11`)
- depth 1: [Explosion detected!](https://www.stnewhorizons.org/ai/events/STH_control.13.md) (`STH_control.13`)

## Flags set by this event

`ai_crisis_under_attack`, `control_stage_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
