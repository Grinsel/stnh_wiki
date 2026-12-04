# STH_onaction.7065

- **Type:** Event
- **ID:** `STH_onaction.7065`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7065](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7065)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The fleet exists
- **Then do:**
  - **The fleet:**
    - **The star system:**
      - Sth Recalc Starbase System Type Flags: **yes**
      - Sth Recalc Colony System Type Flags: **yes**
- Set global flag *"sth_starbase_system_type_cache_verifier_cd"* (360 days)
- Set global flag *"sth_colony_system_type_cache_verifier_cd"* (360 days)

## Triggered By (1)

Events that fire this event:

- [`STH_onaction.7066`](https://www.stnewhorizons.org/ai/events/STH_onaction.7066.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_onaction.7066`](https://www.stnewhorizons.org/ai/events/STH_onaction.7066.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.7066`](https://www.stnewhorizons.org/ai/events/STH_onaction.7066.md)
- depth 1: [`STH_onaction.7065`](https://www.stnewhorizons.org/ai/events/STH_onaction.7065.md) <- **this event**

## Flags set by this event

`sth_colony_system_type_cache_verifier_cd`, `sth_starbase_system_type_cache_verifier_cd`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
