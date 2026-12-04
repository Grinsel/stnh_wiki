# STH_fix.234

- **Type:** Event
- **ID:** `STH_fix.234`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.234](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.234)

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

- **Every Owned Pop Group:**
  - **Where:**
    - Is Pop Category: Ruler
  - **Kill Pop Group:**
    - Pop Group: This
    - +1 Percentage
- **Random Owned Pop Job:**
  - **Where:**
    - Has Job Type: Alcove Drone
  - **Kill Assigned Pop Amount:**
    - +1 Percentage

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
