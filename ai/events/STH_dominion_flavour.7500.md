# STH_dominion_flavour.7500

- **Type:** Event
- **ID:** `STH_dominion_flavour.7500`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.7500](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.7500)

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
    - Leader flag *"weyounIvorta"* is set
    - Leader flag *"weyoun2vorta"* is set
    - Leader flag *"weyoun3vorta"* is set
    - Leader flag *"weyoun4vorta"* is set
    - Leader flag *"weyoun5vorta"* is set
    - Leader flag *"weyoun6vorta"* is set
    - Leader flag *"weyoun7vorta"* is set
    - Leader flag *"weyoun8vorta"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"weyounIvorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Weyoun II
    - Gender: Male
    - +2 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Intellectual
      - Trait: Weyoun Clone
      - Trait: Unifier
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"weyoun2vorta"*
      - Vorta Hero Recruit Message: **yes**
      - Change Leader Portrait: CharWeyoun
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"weyoun2vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Weyoun III
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Weyoun Clone
      - Trait: Galvanizer
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"weyoun3vorta"*
      - Vorta Hero Recruit Message: **yes**
      - Change Leader Portrait: CharWeyoun
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"weyoun3vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Weyoun IV
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Weyoun Clone
      - Trait: Diplomatic
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"weyoun4vorta"*
      - Vorta Hero Recruit Message: **yes**
      - Change Leader Portrait: CharWeyoun
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"weyoun4vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Weyoun V
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Weyoun Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"weyoun5vorta"*
      - Vorta Hero Recruit Message: **yes**
      - Change Leader Portrait: CharWeyoun
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"weyoun5vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Weyoun VI
    - Gender: Male
    - +2 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Weyoun Clone
      - Trait: Righteous
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"weyoun6vorta"*
      - Vorta Hero Recruit Message: **yes**
      - Change Leader Portrait: CharWeyoun
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"weyoun6vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Weyoun VII
    - Gender: Male
    - +2 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Hero
      - Trait: Weyoun Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"weyoun7vorta"*
      - Vorta Hero Recruit Message: **yes**
      - Change Leader Portrait: CharWeyoun
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"weyoun7vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Weyoun VIII
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Weyoun Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"weyoun8vorta"*
      - Vorta Hero Recruit Message: **yes**
      - Change Leader Portrait: CharWeyoun

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`weyoun2vorta`, `weyoun3vorta`, `weyoun4vorta`, `weyoun5vorta`, `weyoun6vorta`, `weyoun7vorta`, `weyoun8vorta`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
