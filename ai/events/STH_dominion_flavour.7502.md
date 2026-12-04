# STH_dominion_flavour.7502

- **Type:** Event
- **ID:** `STH_dominion_flavour.7502`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.7502](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.7502)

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
    - Leader flag *"eris1vorta"* is set
    - Leader flag *"eris2vorta"* is set
    - Leader flag *"eris3vorta"* is set
    - Leader flag *"eris4vorta"* is set
    - Leader flag *"eris5vorta"* is set
    - Leader flag *"eris6vorta"* is set
    - Leader flag *"eris7vorta"* is set
    - Leader flag *"eris8vorta"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"eris1vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Eris II
    - Gender: Female
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: Meticulous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eris2vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"eris2vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Eris III
    - Gender: Female
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: Meticulous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eris3vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"eris3vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Eris IV
    - Gender: Female
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: Meticulous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eris4vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"eris4vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Eris V
    - Gender: Female
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: Meticulous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eris5vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"eris5vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Eris VI
    - Gender: Female
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: Meticulous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eris6vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"eris6vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Eris VII
    - Gender: Female
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: Meticulous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eris7vorta"*
      - Vorta Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
  - **The source:**
    - Leader flag *"eris7vorta"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Eris VIII
    - Gender: Female
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: Meticulous
      - Trait: Renowned Clone
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eris8vorta"*
      - Vorta Hero Recruit Message: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`eris2vorta`, `eris3vorta`, `eris4vorta`, `eris5vorta`, `eris6vorta`, `eris7vorta`, `eris8vorta`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
