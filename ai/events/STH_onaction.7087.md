# STH_onaction.7087

- **Type:** Event
- **ID:** `STH_onaction.7087`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7087](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7087)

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

- **The star system:**
  - Sth Recalc Starbase System Type Flags: **yes**
  - Sth Recalc Colony System Type Flags: **yes**
- Set global flag *"sth_starbase_system_type_cache_verifier_cd"* (360 days)
- Set global flag *"sth_colony_system_type_cache_verifier_cd"* (360 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_starbase_transfer`

## Flags set by this event

`sth_colony_system_type_cache_verifier_cd`, `sth_starbase_system_type_cache_verifier_cd`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
