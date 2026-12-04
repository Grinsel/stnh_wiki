# STH_onaction.551

- **Type:** Event
- **ID:** `STH_onaction.551`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.551](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.551)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is Member World: OR Is Agency Country:
  - **If the following is true:**
    - The overlord exists
  - **Then do:**
    - **The overlord:**
      - **Remove Opinion Modifier:**
        - Who: Previous
        - Modifier: Broke Coalition

## Triggered By (1)

Events that fire this event:

- [`action.213`](https://www.stnewhorizons.org/ai/events/action.213.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`action.213`](https://www.stnewhorizons.org/ai/events/action.213.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.213`](https://www.stnewhorizons.org/ai/events/action.213.md)
- depth 1: [`STH_onaction.551`](https://www.stnewhorizons.org/ai/events/STH_onaction.551.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
