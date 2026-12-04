# STH_fix.270

- **Type:** Event
- **ID:** `STH_fix.270`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.270](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.270)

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

- Global flag *"sth_system_naval_postload_refresh_pending"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove global flag *"sth_system_naval_postload_refresh_pending"*
- **For every country:**
  - **Where:**
    - Uses Any System Naval Scaling: **yes**
  - **If the following is true:**
    - Is Borg Empire: **yes**
    - **Not:** Country flag *"major_faction"* is set
  - **Then do:**
    - Set country flag *"major_faction"*
  - Trigger event [STH_fix.265](https://www.stnewhorizons.org/ai/events/STH_fix.265.md)
  - Trigger event [STH_fix.274](https://www.stnewhorizons.org/ai/events/STH_fix.274.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Triggers (2)

Events this event fires:

- [`STH_fix.265`](https://www.stnewhorizons.org/ai/events/STH_fix.265.md) - from the event's own effects (not a specific option)
- [`STH_fix.274`](https://www.stnewhorizons.org/ai/events/STH_fix.274.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md) <- **this event**
- depth 1: [`STH_fix.265`](https://www.stnewhorizons.org/ai/events/STH_fix.265.md)
- depth 1: [`STH_fix.274`](https://www.stnewhorizons.org/ai/events/STH_fix.274.md)
- depth 2: [`STH_ufp_policy.2`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.2.md)
- depth 3: [`STH_ufp_policy.20`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.20.md)

## Flags set by this event

`major_faction`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
