# STH_hero_leader1.18

- **Type:** Event
- **ID:** `STH_hero_leader1.18`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.18](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.18)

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

- Country flag *"hirogen_hunters"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "hirogenSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 1
  - Is Member World: **no**
  - **Not:** Country flag *"idrin1_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HirogenSpecies
    - Name: Idrin
    - Gender: Male
    - +35 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Renowned Athlete
      - Trait: Adaptable
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"idrin1"*
      - Hero Recruit Message: **yes**
  - Set country flag *"idrin1_spawned"*
  - *Log: "Irin 1 Spawned"*
- **If the following is true:**
  - Years passed: 205
  - Is Member World: **no**
  - **Not:** Country flag *"donik_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HirogenSpecies
    - Name: Donik
    - Gender: Male
    - +23 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Renowned Athlete
      - Trait: Eager
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"donik"*
      - Hero Recruit Message: **yes**
  - Set country flag *"donik_spawned"*
  - *Log: "Donik Spawned"*
- **If the following is true:**
  - Years passed: 210
  - Is Member World: **no**
  - **Not:** Country flag *"idrin2_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HirogenSpecies
    - Name: Idrin
    - Gender: Male
    - +21 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Invader
      - Trait: Eager
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"idrin2"*
      - Hero Recruit Message: **yes**
  - Set country flag *"idrin2_spawned"*
  - *Log: "Irin 2 Spawned"*
- **If the following is true:**
  - Years passed: 215
  - Is Member World: **no**
  - **Not:** Country flag *"karr_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HirogenSpecies
    - Name: Karr
    - Gender: Male
    - +20 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Invader
      - Trait: Eager
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"karr"*
      - Hero Recruit Message: **yes**
  - Set country flag *"karr_spawned"*
  - *Log: "Karr Spawned"*
- **If the following is true:**
  - Years passed: 220
  - Is Member World: **no**
  - **Not:** Country flag *"turanj_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HirogenSpecies
    - Name: Turanj
    - Gender: Male
    - +21 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Aggressive
      - Trait: Engineer
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"turanj"*
      - Hero Recruit Message: **yes**
  - Set country flag *"turanj_spawned"*
  - *Log: "Turanj Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.18`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.18.md) <- **this event**

## Flags set by this event

`donik`, `donik_spawned`, `idrin1`, `idrin1_spawned`, `idrin2`, `idrin2_spawned`, `karr`, `karr_spawned`, `turanj`, `turanj_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
