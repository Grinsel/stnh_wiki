# STH_hero_leader_tng_mu.11

- **Type:** Event
- **ID:** `STH_hero_leader_tng_mu.11`
- **Listed in:** [Events > STH_hero_leader_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.11](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_tng_mu` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_mu_scenario_hero_leader_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **Any one of:**
    - Leader flag *"leladax"* is set
    - Leader flag *"tobindax"* is set
    - Leader flag *"audriddax"* is set
    - Leader flag *"emonydax"* is set
    - Leader flag *"toriasdax"* is set
    - Leader flag *"jorandax"* is set
    - Leader flag *"curzondax"* is set
    - Leader flag *"jadziadax"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"curzondax"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TrillSpecies
    - Name: Jadzia Dax
    - Gender: Female
    - +26 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - Background Planet: Event Target:TrillPlanet
    - Custom Catch Phrase: If you want to know who you are, it's important to know who you've been.
    - Custom Description: Born on Trill Jadzia was always a shy and quiet child, she was very driven by her ambitions to one day be joined to a symbiont.
    - **Traits:**
      - Trait: Spark of Genius
      - Trait: Dax Symbiont
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"jadziadax"*
      - Set leader flag *"dax"*
      - Change Leader Portrait: Jadzia Dax
      - Trill Hero Recruit Message: **yes**
      - Change Background Job: Chief Science Officer
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2341
- **If the following is true:**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"jadziadax"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TrillSpecies
    - Name: Ezri Dax
    - Gender: Female
    - +22 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Custom Description: Ezri Dax, formerly Ezri Tigan, pre-joining with the Dax symbiont was born on New Sydney. She served as a counselor, but her unexpected joining to the Dax symbiont has opened up new doors for her.
    - Background Planet: Event Target:NewsydneyPlanet
    - **Traits:**
      - Trait: Meticulous
      - Trait: Counselor
      - Trait: Dax Symbiont
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"ezridax"*
      - Set leader flag *"dax"*
      - Change Leader Portrait: Ezri Dax
      - Trill Hero Recruit Message: **yes**
      - Change Background Job: Medical Intern
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2347

## Flags set by this event

`dax`, `ezridax`, `jadziadax`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
