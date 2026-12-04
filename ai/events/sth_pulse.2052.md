# sth_pulse.2052

- **Type:** Event
- **ID:** `sth_pulse.2052`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2052](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2052)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country OR Is Borg Empire: OR Is Undine Empire: OR Is Minor Country: OR Is Medium Country:
- Is AI-controlled
- **For any owned leader where:**
  - Leader Class: Scientist OR Is Stnh Commander:
  - Is idle/unassigned

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned fleet:**
  - **Where:**
    - Num Ships: more than 2
    - Ship class is **Military Ship**
    - **Not:** Ship class is **Science Ship**
    - **Not:** The leader exists
  - Trigger event [sth_pulse.2053](https://www.stnewhorizons.org/ai/events/sth_pulse.2053.md)
- **For every owned fleet:**
  - **Where:**
    - Ship class is **Science Ship**
    - **Not:** The leader exists
  - Trigger event [sth_pulse.2054](https://www.stnewhorizons.org/ai/events/sth_pulse.2054.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_fix.188`](https://www.stnewhorizons.org/ai/events/STH_fix.188.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`sth_pulse.2053`](https://www.stnewhorizons.org/ai/events/sth_pulse.2053.md) - from the event's own effects (not a specific option)
- [`sth_pulse.2054`](https://www.stnewhorizons.org/ai/events/sth_pulse.2054.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_fix.188`](https://www.stnewhorizons.org/ai/events/STH_fix.188.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.188`](https://www.stnewhorizons.org/ai/events/STH_fix.188.md)
- depth 1: [`sth_pulse.2052`](https://www.stnewhorizons.org/ai/events/sth_pulse.2052.md) <- **this event**
- depth 2: [`sth_pulse.2053`](https://www.stnewhorizons.org/ai/events/sth_pulse.2053.md)
- depth 2: [`sth_pulse.2054`](https://www.stnewhorizons.org/ai/events/sth_pulse.2054.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
