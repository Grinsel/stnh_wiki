# STH_fix.219

- **Type:** Event
- **ID:** `STH_fix.219`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.219](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.219)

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
  - Species: Event Target:HumanSpecies
  - Name: Nathan Samuels
  - Gender: Male
  - +45 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Frontier Spirit
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"leader_boost"*
    - Set leader flag *"nathanSamuels"*
    - Hero Recruit Message: **yes**
    - Change Background Job: Government Employee
    - Change Leader Portrait: Leader Male 01

## Flags set by this event

`fixPortrait`, `leader_boost`, `nathanSamuels`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
