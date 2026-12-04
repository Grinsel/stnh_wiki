# STH_fix.293

- **Type:** Event
- **ID:** `STH_fix.293`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.293](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.293)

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

- The capital planet exists
- **Any one of:**
  - Country type is **Ufp Member World** AND Has authority type **Federation Sector**
  - Has Government: Federation Sector
  - Has Government: Interstellar Union Sector
- **Not:** Country flag *"stnh_capital_sector_name_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Stnh Set Capital Sector Name: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
