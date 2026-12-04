# STH_fix.199

- **Type:** Event
- **ID:** `STH_fix.199`
- **Listed in:** [Events > STH_fix](groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.199](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.199)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"event_spawned"* is set OR Country flag *"sth_event_country"* is set
    - **None of these:**
      - Country flag *"coppelius_council"* is set
      - Country flag *"xindi_council"* is set
  - Destroy country: yes

---

[Events index](index.md) | [All areas](../index.md)
