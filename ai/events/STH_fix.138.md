# STH_fix.138

- **Type:** Event
- **ID:** `STH_fix.138`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.138](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.138)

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

- Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every system:**
  - **Where:**
    - Is Capital System: **yes**
  - **Starbase:**
    - Set starbase size: **Outpost**
    - Set starbase size: **Starbase (Level I)**

## Triggered By (2)

Events that fire this event:

- [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md) - via its own effects (not a specific option)
- [`STH_tng_mu.12`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.12.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [`STH_fix.138`](https://www.stnewhorizons.org/ai/events/STH_fix.138.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
