# STH_dominion_flavour.7501

- **Type:** Event
- **ID:** `STH_dominion_flavour.7501`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.7501](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.7501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **Any one of:**
    - Leader flag *"keevanIvorta"* is set
    - Leader flag *"keevan2vorta"* is set
    - Leader flag *"keevan3vorta"* is set
    - Leader flag *"keevan4vorta"* is set
    - Leader flag *"keevan5vorta"* is set
    - Leader flag *"keevan6vorta"* is set
    - Leader flag *"keevan7vorta"* is set
    - Leader flag *"keevan8vorta"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"keevanIvorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Keevan II
    - Gender: Male
    - +2 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Righteous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"keevan2vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"weyoun2vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VortaSpecies
    - Name: Keevan III
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Logician
      - Trait: Meticulous
      - Trait: Trickster
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"keevan3vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"keevan3vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Keevan IV
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Righteous
      - Trait: Renowned Clone
      - Trait: First Contact Specialist
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"keevan4vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"keevan4vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Keevan V
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Righteous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"keevan5vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"keevan5vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VortaSpecies
    - Name: Keevan VI
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Logician
      - Trait: Meticulous
      - Trait: Trickster
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"keevan6vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"keevan6vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VortaSpecies
    - Name: Keevan VII
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Logician
      - Trait: Hero
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"keevan7vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"keevan7vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VortaSpecies
    - Name: Keevan VIII
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Logician
      - Trait: Meticulous
      - Trait: Trickster
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"keevan8vorta"*
      - Vorta Hero Recruit Message: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`keevan2vorta`, `keevan3vorta`, `keevan4vorta`, `keevan5vorta`, `keevan6vorta`, `keevan7vorta`, `keevan8vorta`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
