# sth_pulse.2053

- **Type:** Event
- **ID:** `sth_pulse.2053`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2053](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2053)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** The leader exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
      - Is idle/unassigned
    - **Two scopes back:**
      - Assign leader: The previous scope
    - *Log: "\[this.GetName\] assigned to \[prevprev.GetName\]"*

## Triggered By (1)

Events that fire this event:

- [`sth_pulse.2052`](https://www.stnewhorizons.org/ai/events/sth_pulse.2052.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_fix.188`](https://www.stnewhorizons.org/ai/events/STH_fix.188.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.188`](https://www.stnewhorizons.org/ai/events/STH_fix.188.md)
- depth 1: [`sth_pulse.2052`](https://www.stnewhorizons.org/ai/events/sth_pulse.2052.md)
- depth 2: [`sth_pulse.2053`](https://www.stnewhorizons.org/ai/events/sth_pulse.2053.md) <- **this event**
- depth 2: [`sth_pulse.2054`](https://www.stnewhorizons.org/ai/events/sth_pulse.2054.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
