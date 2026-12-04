# STH_fix.226

- **Type:** Event
- **ID:** `STH_fix.226`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.226](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.226)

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

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Rura Penthe
  - Repair Rura Penthe Capital: **yes**
  - *Log: "STH_fix.226 - Attempted to fix \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Starting Buildings Added
- **For every owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Boreth Planet
  - Repair Boreth Capital: **yes**
  - *Log: "STH_fix.226 - Attempted to fix \[THIS.GetName\]"*
  - **The planet:**
    - Set Carrier Flag: Starting Buildings Added

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
