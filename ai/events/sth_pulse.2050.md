# sth_pulse.2050

- **Type:** Event
- **ID:** `sth_pulse.2050`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2050](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2050)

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

- Is a normal country
- Is AI-controlled
- **Count Owned Fleet:**
  - Count: more than 0
  - **Where:**
    - Fleet power: more than 4000
    - Ship class is **Military Ship**
    - **Not:** The leader exists
- **Count Owned Leader:**
  - Count: fewer than 6
  - **Where:**
    - Is Stnh Commander: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned fleet:**
  - **Where:**
    - Fleet power: more than 4000
    - Ship class is **Military Ship**
    - **Not:** The leader exists
  - Trigger event [sth_pulse.2051](https://www.stnewhorizons.org/ai/events/sth_pulse.2051.md)
  - Trigger event [sth_pulse.2051](https://www.stnewhorizons.org/ai/events/sth_pulse.2051.md) after 1 days
  - Trigger event [sth_pulse.2051](https://www.stnewhorizons.org/ai/events/sth_pulse.2051.md) after 2 days
  - Trigger event [sth_pulse.2051](https://www.stnewhorizons.org/ai/events/sth_pulse.2051.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [`sth_pulse.2051`](https://www.stnewhorizons.org/ai/events/sth_pulse.2051.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_pulse.2050`](https://www.stnewhorizons.org/ai/events/sth_pulse.2050.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.2050`](https://www.stnewhorizons.org/ai/events/sth_pulse.2050.md) <- **this event**
- depth 1: [`sth_pulse.2051`](https://www.stnewhorizons.org/ai/events/sth_pulse.2051.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
