# STH_trill_mechanics.453

- **Type:** Event
- **ID:** `STH_trill_mechanics.453`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.453](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.453)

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
  - **Any one of:**
    - Leader flag *"kashatal"* is set
    - Leader flag *"jovartal"* is set
    - Leader flag *"madelatal"* is set
    - Leader flag *"matsutal"* is set
    - Leader flag *"senndatal"* is set
    - Leader flag *"greytal"* is set
    - Leader flag *"adiratal"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"kashatal"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TrillSpecies
    - Name: Jovar Tal
    - Gender: Female
    - +25 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Tal Symbiont
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"jovartal"*
      - Set leader flag *"tal"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"jovartal"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TrillSpecies
    - Name: Madela Tal
    - Gender: Female
    - +18 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Tal Symbiont
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"madelatal"*
      - Set leader flag *"tal"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"madelatal"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Cara Tal
    - Gender: Male
    - +22 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Tal Symbiont
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"caratal"*
      - Set leader flag *"tal"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"caratal"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Matsu Tal
    - Gender: Female
    - +21 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Tal Symbiont
      - Trait: Engineer
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"matsutal"*
      - Set leader flag *"tal"*
      - Set leader flag *"stengineer"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"matsutal"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TrillSpecies
    - Name: Senna Tal
    - Gender: Male
    - +17 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Tal Symbiont
      - Trait: Hero
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"senndatal"*
      - Set leader flag *"tal"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"senndatal"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Grey Tal
    - Gender: Male
    - +17 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Tal Symbiont
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"greytal"*
      - Set leader flag *"tal"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"greytal"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:HumanSpecies
    - Name: Adira Tal
    - Gender: Male
    - +19 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:EarthPlanet
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Tal Symbiont
      - Trait: Hero
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"adiratal"*
      - Set leader flag *"tal"*
      - Trill Hero Recruit Message: **yes**
      - Change Leader Portrait: Adira Tal

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`adiratal`, `caratal`, `greytal`, `jovartal`, `madelatal`, `matsutal`, `senndatal`, `stengineer`, `tal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
