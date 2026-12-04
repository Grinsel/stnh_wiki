# STH_onaction.7064

- **Type:** Event
- **ID:** `STH_onaction.7064`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7064](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7064)

## Properties

- **Event type:** Planet (`planet_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is a colony
- **Then do:**
  - Set planet flag *"sth_auto_migrate_colony_too_new"* (1500 days)
- **The star system:**
  - Sth Recalc Colony System Type Flags: **yes**
- Set global flag *"sth_colony_system_type_cache_verifier_cd"* (360 days)

## Flags set by this event

`sth_auto_migrate_colony_too_new`, `sth_colony_system_type_cache_verifier_cd`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
