# STH_fix.241

- **Type:** Event
- **ID:** `STH_fix.241`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.241](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.241)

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
    - Species class is **Morphogenic**
  - **Kill Pop Group:**
    - Pop Group: This
    - +0.7 Percentage
- **Every Owned Pop Group:**
  - **Where:**
    - Species class is **Gene-Engineered**
  - **Kill Pop Group:**
    - Pop Group: This
    - +0.5 Percentage
- **Every Owned Pop Group:**
  - **Where:**
    - Species class is **Gene-Engineered**
  - **Kill Pop Group:**
    - Pop Group: This
    - +0.6 Percentage

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
