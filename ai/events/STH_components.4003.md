# STH_components.4003

- **Type:** Event
- **ID:** `STH_components.4003`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.4003](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.4003)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Trigger Conditions

The event can only fire if:

- **This scope:**
  - Ship size is **Nor-Class Station**
  - The leader exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **This scope:**
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Unassign leader
- Trigger event [STH_components.4004](https://www.stnewhorizons.org/ai/events/STH_components.4004.md) after 10 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_disabled`

## Triggers (1)

Events this event fires:

- [`STH_components.4004`](https://www.stnewhorizons.org/ai/events/STH_components.4004.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_components.4003`](https://www.stnewhorizons.org/ai/events/STH_components.4003.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.4003`](https://www.stnewhorizons.org/ai/events/STH_components.4003.md) <- **this event**
- depth 1: [`STH_components.4004`](https://www.stnewhorizons.org/ai/events/STH_components.4004.md)
- depth 2: [`STH_fix.177`](https://www.stnewhorizons.org/ai/events/STH_fix.177.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
