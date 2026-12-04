# STH_fix.274

- **Type:** Event
- **ID:** `STH_fix.274`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.274](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.274)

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

- Uses Any System Naval Scaling: **yes**
- Needs System Naval Mobilization Refresh: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Check Generic System Numbers: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`
- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.270`](https://www.stnewhorizons.org/ai/events/STH_fix.270.md)
- depth 1: [`STH_fix.265`](https://www.stnewhorizons.org/ai/events/STH_fix.265.md)
- depth 1: [`STH_fix.274`](https://www.stnewhorizons.org/ai/events/STH_fix.274.md) <- **this event**
- depth 2: [`STH_ufp_policy.2`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.2.md)
- depth 3: [`STH_ufp_policy.20`](https://www.stnewhorizons.org/ai/events/STH_ufp_policy.20.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
