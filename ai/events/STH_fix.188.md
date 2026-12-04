# STH_fix.188

- **Type:** Event
- **ID:** `STH_fix.188`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.188](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.188)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Is AI-controlled
  - Trigger event [sth_pulse.2052](https://www.stnewhorizons.org/ai/events/sth_pulse.2052.md)

## Triggers (1)

Events this event fires:

- [`sth_pulse.2052`](https://www.stnewhorizons.org/ai/events/sth_pulse.2052.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_fix.188`](https://www.stnewhorizons.org/ai/events/STH_fix.188.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.188`](https://www.stnewhorizons.org/ai/events/STH_fix.188.md) <- **this event**
- depth 1: [`sth_pulse.2052`](https://www.stnewhorizons.org/ai/events/sth_pulse.2052.md)
- depth 2: [`sth_pulse.2053`](https://www.stnewhorizons.org/ai/events/sth_pulse.2053.md)
- depth 2: [`sth_pulse.2054`](https://www.stnewhorizons.org/ai/events/sth_pulse.2054.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
