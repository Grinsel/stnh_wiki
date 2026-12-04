# STH_fix.201

- **Type:** Event
- **ID:** `STH_fix.201`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.201](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.201)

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

- **Any one of:**
  - **All of:**
    - Country type is **Great House**
    - **Any Owned Starbase:**
  - **Any Owned Starbase:**
    - Has Starbase Module: Shipyard OR Has Starbase Module: Shipyard Undine OR Has Starbase Module: Shipyard Utopia

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country type is **Great House**
- **Then do:**
  - **Every Owned Starbase:**
    - Set Ship Construction Type: Starbase Shipyard
- **Otherwise:**
  - **Every Owned Starbase:**
    - **Where:**
      - Has Starbase Module: Shipyard OR Has Starbase Module: Shipyard Undine OR Has Starbase Module: Shipyard Utopia
    - Set Ship Construction Type: Starbase Shipyard

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`sth_start.26`](https://www.stnewhorizons.org/ai/events/sth_start.26.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_onaction.7058`](https://www.stnewhorizons.org/ai/events/STH_onaction.7058.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.7058`](https://www.stnewhorizons.org/ai/events/STH_onaction.7058.md)
- depth 1: [`sth_start.26`](https://www.stnewhorizons.org/ai/events/sth_start.26.md)
- depth 2: [`STH_fix.201`](https://www.stnewhorizons.org/ai/events/STH_fix.201.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
