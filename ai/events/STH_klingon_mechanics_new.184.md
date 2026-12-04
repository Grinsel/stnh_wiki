# STH_klingon_mechanics_new.184

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.184`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.184](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.184)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is Scope Type: Empire
- **Then do:**
  - Trigger event [STH_klingon_mechanics_new.185](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.185.md)
- **If the following is true:**
  - The source exists
  - **The source:**
    - Is Scope Type: Empire
- **Then do:**
  - **The source:**
    - Trigger event [STH_klingon_mechanics_new.185](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.185.md)
- **If the following is true:**
  - The source's source exists
  - **The source's source:**
    - Is Scope Type: Empire
- **Then do:**
  - **The source's source:**
    - Trigger event [STH_klingon_mechanics_new.185](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.185.md)
- **If the following is true:**
  - The source (3rd level) exists
  - **The source (3rd level):**
    - Is Scope Type: Empire
- **Then do:**
  - **The source (3rd level):**
    - Trigger event [STH_klingon_mechanics_new.185](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.185.md)
- **If the following is true:**
  - The source (4th level) exists
  - **The source (4th level):**
    - Is Scope Type: Empire
- **Then do:**
  - **The source (4th level):**
    - Trigger event [STH_klingon_mechanics_new.185](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.185.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_status_quo`
- `on_status_quo_forced`
- `on_war_lost`

## Triggers (1)

Events this event fires:

- [`STH_klingon_mechanics_new.185`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.185.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.184`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.184.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.184`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.184.md) <- **this event**
- depth 1: [`STH_klingon_mechanics_new.185`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.185.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
