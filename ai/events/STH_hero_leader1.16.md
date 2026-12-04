# STH_hero_leader1.16

- **Type:** Event
- **ID:** `STH_hero_leader1.16`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.16](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader1` (faction: generic, category: misc, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_leader_events1.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"andorian_empire"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "andorianSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 1
  - Is Member World: **no**
  - **Not:** Country flag *"tarah_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: General
    - Species: Event Target:AndorianSpecies
    - Name: Tarah
    - Gender: Female
    - +42 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Butcher
      - Trait: Invader
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"tarah"*
      - Hero Recruit Message: **yes**
  - Set country flag *"tarah_spawned"*
  - *Log: "Tarah Spawned"*
- **If the following is true:**
  - Years passed: 8
  - Is Member World: **no**
  - **Not:** Country flag *"talas_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:AndorianSpecies
    - Name: Talas
    - Gender: Female
    - +36 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Engineer
      - Trait: Security Chief
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"telev"*
      - Hero Recruit Message: **yes**
  - Set country flag *"talas_spawned"*
  - *Log: "Talas Spawned"*
- **If the following is true:**
  - Years passed: 5
  - Is Member World: **no**
  - **Not:** Country flag *"telev_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:AndorianSpecies
    - Name: Telev
    - Gender: Male
    - +27 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scout
      - Trait: Aggressive
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"telev"*
      - Hero Recruit Message: **yes**
  - Set country flag *"telev_spawned"*
  - *Log: "Telev Spawned"*
- **If the following is true:**
  - Years passed: 2
  - Is Member World: **no**
  - **Not:** Country flag *"thoris_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:AndorianSpecies
    - Name: Anlenthoris Ch'Vhendreni
    - Gender: Male
    - +42 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Retired Fleet Officer
      - Trait: Diplomat
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"thoris"*
      - Hero Recruit Message: **yes**
  - Set country flag *"thoris_spawned"*
  - *Log: "Anlenthoris ch'Vhendreni Spawned"*
- **If the following is true:**
  - Years passed: 75
  - Is Member World: **no**
  - **None of these:**
    - Country flag *"shukar_spawned"* is set
    - **For any owned leader where:**
      - Leader flag *"shukar"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:AndorianSpecies
    - Name: Shukar
    - Gender: Male
    - +24 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Eager
      - Trait: Fleet Logistician
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"shukar"*
      - Hero Recruit Message: **yes**
  - Set country flag *"shukar_spawned"*
  - *Log: "Shukar Spawned"*
- **If the following is true:**
  - Years passed: 81
  - Is Member World: **no**
  - **Not:** Country flag *"shras_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:AndorianSpecies
    - Name: Shras Endilev
    - Gender: Male
    - +23 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Architectural Interest
      - Trait: Diplomat
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"shras"*
      - Hero Recruit Message: **yes**
  - Set country flag *"shras_spawned"*
  - *Log: "Shras Endilev Spawned"*
- **If the following is true:**
  - Years passed: 106
  - Is Member World: **no**
  - **Not:** Country flag *"thelin_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:AenarSpecies
    - Name: Thelin Th'Valrass
    - Gender: Male
    - +24 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Eager
      - Trait: Fleet Logistician
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"thelin"*
      - Hero Recruit Message: **yes**
  - Set country flag *"thelin_spawned"*
  - *Log: "Thelin th'Valrass Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.16`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.16.md) <- **this event**

## Flags set by this event

`shras`, `shras_spawned`, `shukar`, `shukar_spawned`, `talas_spawned`, `tarah`, `tarah_spawned`, `telev`, `telev_spawned`, `thelin`, `thelin_spawned`, `thoris`, `thoris_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
