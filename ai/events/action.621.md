# action.621

- **Type:** Event
- **ID:** `action.621`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.621](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.621)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Has First Contact Dlc: **yes**
- Has Any Active Pre Ftl Agreement: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Fire On Action:**
  - On Action: On Five Year Random Pulse Pre Ftl

## Triggered By (1)

Events that fire this event:

- [`action.620`](https://www.stnewhorizons.org/ai/events/action.620.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`action.620`](https://www.stnewhorizons.org/ai/events/action.620.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.620`](https://www.stnewhorizons.org/ai/events/action.620.md)
- depth 1: [`action.621`](https://www.stnewhorizons.org/ai/events/action.621.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
