# STH_fix.156

- **Type:** Event
- **ID:** `STH_fix.156`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.156](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.156)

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
  - Name: William Riker
  - Gender: Male
  - +49 Set Age
  - +7 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Description: Hailing from Alaska on Earth William T Riker, was once described as 'simply the finest officer with whom I have ever served' by Starfleet legend Admiral Picard.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Squadron Leader
    - Trait: Resilient
    - Trait: Elite Admiral
    - Trait: Rear Admiral
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"willriker"*
    - Change Leader Portrait: Will Riker
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Commander
    - **Change Leader Birthday:**
      - BIRTHDAY: 2335
- Set country flag *"riker_spawned"*
- *Log: "Riker Spawned"*

## Flags set by this event

`riker_spawned`, `willriker`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
