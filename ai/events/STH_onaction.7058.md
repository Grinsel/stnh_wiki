# STH_onaction.7058

- **Type:** Event
- **ID:** `STH_onaction.7058`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7058](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7058)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: fewer than 1
- **Not:** Global flag *"sth_start_country_sweep_done"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_start_country_sweep_done"*
- **For every country:**
  - Trigger event [sth_start.26](https://www.stnewhorizons.org/ai/events/sth_start.26.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Triggers (1)

Events this event fires:

- [`sth_start.26`](https://www.stnewhorizons.org/ai/events/sth_start.26.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_onaction.7058`](https://www.stnewhorizons.org/ai/events/STH_onaction.7058.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.7058`](https://www.stnewhorizons.org/ai/events/STH_onaction.7058.md) <- **this event**
- depth 1: [`sth_start.26`](https://www.stnewhorizons.org/ai/events/sth_start.26.md)
- depth 2: [`STH_fix.201`](https://www.stnewhorizons.org/ai/events/STH_fix.201.md)

## Flags set by this event

`sth_start_country_sweep_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
