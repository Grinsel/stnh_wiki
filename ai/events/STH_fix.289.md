# STH_fix.289

- **Type:** Event
- **ID:** `STH_fix.289`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.289](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.289)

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
- **Not:** Global flag *"sth_country_classification_cache_migration_done"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_country_classification_cache_migration_done"*
- Set global flag *"sth_orphaned_outpost_repair_bootstrap_done"*
- Set global flag *"sth_orphaned_outpost_repair_pending"*
- **For every country:**
  - Stnh Refresh Country Classification Caches: **yes**
- **Every Galaxy Planet:**
  - **If the following is true:**
    - Has Carrier Flag: Sth Planet Pop Status Dirty
  - **Then do:**
    - Set variable *"sth_planet_pop_status_dirty"* = 1
    - Remove Carrier Flag: Sth Planet Pop Status Dirty
  - **If the following is true:**
    - Has Carrier Flag: Sth Has Unassimilated Pops
  - **Then do:**
    - **Carrier Event:**
      - Id: STH Borg.55

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_country_classification_cache_migration_done`, `sth_orphaned_outpost_repair_bootstrap_done`, `sth_orphaned_outpost_repair_pending`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
