# STH_fix.71

- **Type:** Event
- **ID:** `STH_fix.71`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.71](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.71)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- Is Earth Or Ufp Story Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_fix.72](https://www.stnewhorizons.org/ai/events/STH_fix.72.md) after 2 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_fix.72`](https://www.stnewhorizons.org/ai/events/STH_fix.72.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_fix.71`](https://www.stnewhorizons.org/ai/events/STH_fix.71.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.71`](https://www.stnewhorizons.org/ai/events/STH_fix.71.md) <- **this event**
- depth 1: [`STH_fix.72`](https://www.stnewhorizons.org/ai/events/STH_fix.72.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
