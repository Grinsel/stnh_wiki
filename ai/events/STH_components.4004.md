# STH_components.4004

- **Type:** Event
- **ID:** `STH_components.4004`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.4004](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.4004)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_component_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Disabled: **no**

## Triggered By (2)

Events that fire this event:

- [`STH_components.4003`](https://www.stnewhorizons.org/ai/events/STH_components.4003.md) - via its own effects (not a specific option)
- [`STH_fix.177`](https://www.stnewhorizons.org/ai/events/STH_fix.177.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_components.4003`](https://www.stnewhorizons.org/ai/events/STH_components.4003.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.4003`](https://www.stnewhorizons.org/ai/events/STH_components.4003.md)
- depth 1: [`STH_components.4004`](https://www.stnewhorizons.org/ai/events/STH_components.4004.md) <- **this event**
- depth 2: [`STH_fix.177`](https://www.stnewhorizons.org/ai/events/STH_fix.177.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
