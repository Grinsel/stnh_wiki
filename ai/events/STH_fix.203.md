# STH_fix.203

- **Type:** Event
- **ID:** `STH_fix.203`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.203](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.203)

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

- **Every Owned Starbase:**
  - **Set starbase module:**
    - +1 Slot
    - Module: Shipyard
- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Great House Starbase**
  - **Starbase:**
    - **Set starbase module:**
      - +1 Slot
      - Module: Shipyard

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
