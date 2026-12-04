# STH_fix.292

- **Type:** Event
- **ID:** `STH_fix.292`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.292](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.292)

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
- **Not:** Global flag *"stnh_capital_sector_name_migration_v4_done"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"stnh_capital_sector_name_migration_v4_done"*
- **For every country:**
  - **Where:**
    - The capital planet exists
    - **Any one of:**
      - Country type is **Ufp Member World** AND Has authority type **Federation Sector**
      - Has Government: Federation Sector
      - Has Government: Interstellar Union Sector
  - Stnh Set Capital Sector Name: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`stnh_capital_sector_name_migration_v4_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
