# STH_war.2070

- **Type:** Event
- **ID:** `STH_war.2070`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2070](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2070)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Is at war
- **Not:** Country flag *"sth_we_max_crisis_active"* is set
- **For any war where:**
  - **Any one of:**
    - Attacker War Exhaustion: more than 0.99
    - Defender War Exhaustion: more than 0.99

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_we_max_crisis_active"*
- Set variable *"sth_we_escalation_stage"* = 1
- Apply modifier **"Political Strain"** for 360 days
- Trigger event [STH_war.2071](https://www.stnewhorizons.org/ai/events/STH_war.2071.md) after 180 days

## Triggers (1)

Events this event fires:

- [`STH_war.2071`](https://www.stnewhorizons.org/ai/events/STH_war.2071.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_war.2070`](https://www.stnewhorizons.org/ai/events/STH_war.2070.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.2070`](https://www.stnewhorizons.org/ai/events/STH_war.2070.md) <- **this event**
- depth 1: [`STH_war.2071`](https://www.stnewhorizons.org/ai/events/STH_war.2071.md)

## Flags set by this event

`sth_we_max_crisis_active`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
