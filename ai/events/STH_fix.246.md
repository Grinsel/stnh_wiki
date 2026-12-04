# STH_fix.246

- **Type:** Event
- **ID:** `STH_fix.246`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.246](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.246)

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

- **Every Galaxy Species:**
  - **Where:**
    - Species flag *"organic_species"* is set
  - **Modify Species:**
    - Species: This
    - Gain trait: **Organic**
- **Every Galaxy Species:**
  - **Where:**
    - Species flag *"assimilated_species"* is set
  - **Modify Species:**
    - Species: This
    - Gain trait: **We are the Borg**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
