# STH_hero_leader1.11

- **Type:** Event
- **ID:** `STH_hero_leader1.11`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.11](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.11)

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

- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "vulcanSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 2
  - Is Member World: **no**
  - **Not:** Country flag *"vlas_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VulcanSpecies
    - Name: V'Las
    - Gender: Male
    - +155 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Corrupt
      - Trait: Unifier
    - **Effect:**
      - Change Background Job: Senior Ambassador
      - Change Leader Portrait: CharVlas
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"vlas"*
      - Hero Recruit Message: **yes**
  - Set country flag *"vlas_spawned"*
  - *Log: "Vlas Spawned"*
- **If the following is true:**
  - Years passed: 7
  - Is Member World: **no**
  - **Not:** Country flag *"stel_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VulcanSpecies
    - Name: Stel
    - Gender: Male
    - +78 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Security Officer
    - **Effect:**
      - Change Background Job: Chief Tactical Officer
      - Recruitable: **yes**
      - Set leader flag *"vulcan_stel"*
      - Hero Recruit Message: **yes**
  - Set country flag *"stel_spawned"*
  - *Log: "Stel Spawned"*
- **If the following is true:**
  - Years passed: 50
  - Is Member World: **no**
  - **Not:** Country flag *"sarek_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VulcanSpecies
    - Name: Sarek
    - Gender: Male
    - +55 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Righteous
    - **Effect:**
      - Change Background Job: Senior Ambassador
      - Change Leader Portrait: CharSarek
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"sarek"*
      - Hero Recruit Message: **yes**
  - Set country flag *"sarek_spawned"*
  - *Log: "Sarek Spawned"*
- **If the following is true:**
  - Years passed: 143
  - Is a Vulcan story empire
  - Is Member World: **no**
  - **Not:** Country flag *"tuvok_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VulcanSpecies
    - Name: Tuvok
    - Gender: Male
    - +55 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Ethic: Pacifist
    - Custom Description: Tuvok was born on Vulcan and has had a distinguished career in Starfleet, serving on multiple vessels and prominently as Tactical Officer on the USS Voyager.
    - **Traits:**
      - Trait: Fleet Logistician
      - Trait: Cautious
      - Trait: Security Chief
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"tuvok"*
      - Change Background Job: Chief Tactical Officer
      - Change Leader Portrait: MirrorTuvok
      - Hero Recruit Message: **yes**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2264
  - Set country flag *"tuvok_spawned"*
  - *Log: "Tuvok Spawned"*
- **If the following is true:**
  - Years passed: 55
  - Is a Vulcan story empire
  - Is Member World: **no**
  - **Not:** Country flag *"terral_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VulcanSpecies
    - Name: Terral
    - Gender: Male
    - +59 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Fleet Logistician
      - Trait: Cautious
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"terral"*
      - Change Leader Portrait: CharTerral
      - Hero Recruit Message: **yes**
  - Set country flag *"terral_spawned"*
  - *Log: "Terral Spawned"*
- **If the following is true:**
  - Years passed: 203
  - Is a Vulcan story empire
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "vulcanSpecies" exists
  - **Not:** Country flag *"vorik_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VulcanSpecies
    - Name: Vorik
    - Gender: Male
    - +50 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Expertise: Computing
      - Trait: Art Patron
      - Trait: Engineer
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"vorik"*
      - Set leader flag *"stengineer"*
      - Hero Recruit Message: **yes**
      - Change Background Job: Engineer Officer
  - Set country flag *"vorik_spawned"*
  - *Log: "Vorik Spawned"*
- **If the following is true:**
  - Years passed: 242
  - Is a Vulcan story empire
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "vulcanSpecies" exists
  - **Not:** Country flag *"tlyn_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VulcanSpecies
    - Name: T'Lyn
    - Gender: Female
    - +62 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Expertise: Computing
      - Trait: Intellectual
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"tyln"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: CharTlyn
      - Change Background Job: Chief Science Officer
  - Set country flag *"tlyn_spawned"*
  - *Log: "T'lyn Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.11.md) <- **this event**

## Flags set by this event

`fixPortrait`, `sarek`, `sarek_spawned`, `stel_spawned`, `stengineer`, `terral`, `terral_spawned`, `tlyn_spawned`, `tuvok`, `tuvok_spawned`, `tyln`, `vlas`, `vlas_spawned`, `vorik`, `vorik_spawned`, `vulcan_stel`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
