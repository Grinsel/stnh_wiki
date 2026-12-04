# STH_onaction.7061

- **Type:** Event
- **ID:** `STH_onaction.7061`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7061](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7061)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_onaction.7061 - manual rebuild system type caches"*
- Sth Rebuild Stnh Static System Type Cache: **yes**
- Sth Rebuild Colony System Type Cache: **yes**
- Sth Rebuild Starbase System Type Cache: **yes**
- Set global flag *"sth_colony_system_type_cache_verifier_cd"* (360 days)
- Set global flag *"sth_starbase_system_type_cache_verifier_cd"* (360 days)

## Flags set by this event

`sth_colony_system_type_cache_verifier_cd`, `sth_starbase_system_type_cache_verifier_cd`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
