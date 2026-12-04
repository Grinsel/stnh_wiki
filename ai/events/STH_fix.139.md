# STH_fix.139

- **Type:** Event
- **ID:** `STH_fix.139`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.139](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.139)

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

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Starbase:**
  - Set starbase size: **Outpost**
  - Set starbase size: **Starbase (Level I)**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_press_begin`

## Triggered By (1)

Events that fire this event:

- [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`)
- depth 1: [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md)
- depth 2: [`STH_fix.139`](https://www.stnewhorizons.org/ai/events/STH_fix.139.md) <- **this event**
- depth 2: [`sth_start.11`](https://www.stnewhorizons.org/ai/events/sth_start.11.md)
- depth 2: [`sth_start.19`](https://www.stnewhorizons.org/ai/events/sth_start.19.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
