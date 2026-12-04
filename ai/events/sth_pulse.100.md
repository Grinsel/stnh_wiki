# sth_pulse.100

- **Type:** Event
- **ID:** `sth_pulse.100`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.100](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.100)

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

- Recently Lost War: **yes**
- Owned planets: 1
- Country type is **Fail text**
- Is independent
- Is not an Assimilator
- Is AI-controlled
- **Not:** Country flag *"recentPromotion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [sth_pulse.101](https://www.stnewhorizons.org/ai/events/sth_pulse.101.md) after 2 days
- **Randomly choose one of:**
  - **50:**
    - Set country flag *"sth_minor_country"*
  - **50:**
    - Set country flag *"sth_medium_country"*
- Set country flag *"recentDemotion"* (720 days)

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Isolationism](https://www.stnewhorizons.org/ai/events/sth_pulse.101.md) (`sth_pulse.101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_pulse.100`](https://www.stnewhorizons.org/ai/events/sth_pulse.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.100`](https://www.stnewhorizons.org/ai/events/sth_pulse.100.md) <- **this event**
- depth 1: [\[From.GetName\] Isolationism](https://www.stnewhorizons.org/ai/events/sth_pulse.101.md) (`sth_pulse.101`)

## Flags set by this event

`recentDemotion`, `sth_medium_country`, `sth_minor_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
