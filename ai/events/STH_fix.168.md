# STH_fix.168

- **Type:** Event
- **ID:** `STH_fix.168`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.168](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.168)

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
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Morgan Bateson
  - +42 Set Age
  - +2 Skill
  - Gender: Male
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Logician
    - Trait: Adaptable
  - **Effect:**
    - Change Background Job: Starfleet Commander
    - Set leader flag *"morgan_bateson"*
    - Change Leader Portrait: CharBateson
    - Legend Hero Recruit Message: **yes**
    - Set leader flag *"sthero"*

## Flags set by this event

`morgan_bateson`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
