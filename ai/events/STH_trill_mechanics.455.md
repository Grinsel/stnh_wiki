# STH_trill_mechanics.455

- **Type:** Event
- **ID:** `STH_trill_mechanics.455`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.455](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.455)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_trill_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Leader flag *"amanijoula"* is set OR Leader flag *"anjadijoula"* is set OR Leader flag *"bejalijoula"* is set OR Leader flag *"brexenijoula"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"amanijoula"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TrillSpecies
    - Name: Anjad Ijoula
    - Gender: Female
    - +28 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"anjadijoula"*
      - Set leader flag *"ijoula"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"anjadijoula"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Bejal Ijoula
    - Gender: Male
    - +25 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - **Traits:**
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"bejalijoula"*
      - Set leader flag *"ijoula"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"bejalijoula"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TrillSpecies
    - Name: Brexen Ijoula
    - Gender: Female
    - +21 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Engineer
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"brexenijoula"*
      - Set leader flag *"ijoula"*
      - Set leader flag *"stengineer"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"brexenijoula"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TrillSpecies
    - Name: Kell Ijoula
    - Gender: Male
    - +21 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"kellijoula"*
      - Set leader flag *"ijoula"*
      - Trill Hero Recruit Message: **yes**

## Flags set by this event

`anjadijoula`, `bejalijoula`, `brexenijoula`, `ijoula`, `kellijoula`, `stengineer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
