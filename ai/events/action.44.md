# action.44

- **Type:** Event
- **ID:** `action.44`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.44](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.44)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - **Every War Participant:**
    - **Where:**
      - **The source's source:**
        - **Is War Participant:**
          - Who: Prev
          - Side: Root
    - **The source's source:**
      - **Every War Participant:**
        - **Where:**
          - **The source's source:**
            - **Is War Participant:**
              - Who: Prev
              - Side: Root.From
        - **Set Closed Borders:**
          - Who: Prevprev
          - Status: **no**
          - +5 Forced

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_won`

## Triggered By (1)

Events that fire this event:

- [`action.45`](https://www.stnewhorizons.org/ai/events/action.45.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`action.45`](https://www.stnewhorizons.org/ai/events/action.45.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.45`](https://www.stnewhorizons.org/ai/events/action.45.md)
- depth 1: [`action.44`](https://www.stnewhorizons.org/ai/events/action.44.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
