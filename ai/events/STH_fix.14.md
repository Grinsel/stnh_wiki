# STH_fix.14

- **Type:** Event
- **ID:** `STH_fix.14`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.14](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.14)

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

- **Create a new leader:**
  - Class: Official
  - Species: Event Target:TrillSpecies
  - Name: Curzon Dax
  - Gender: Male
  - +110 Set Age
  - +3 Skill
  - **Traits:**
    - Trait: Diplomat
    - Trait: Dax Symbiont
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"curzondax"*
    - Trill Hero Recruit Message: **yes**

## Flags set by this event

`curzondax`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
