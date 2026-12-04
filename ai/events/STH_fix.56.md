# STH_fix.56

- **Type:** Event
- **ID:** `STH_fix.56`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.56](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.56)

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
  - **Every Owned Pop Species:**
    - **Where:**
      - Species class is **Humanoid**
    - Change Species Portrait: Xahean
- **Random Galaxy Species:**
  - **Where:**
    - Species class is **Humanoid**
  - Change Species Portrait: Xahean

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
