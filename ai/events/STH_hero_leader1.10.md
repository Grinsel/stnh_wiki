# STH_hero_leader1.10

- **Type:** Event
- **ID:** `STH_hero_leader1.10`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.10](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.10)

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

- Has Tng Era Scenario: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: at least 210
  - Country flag *"vidiian_sodality"* is set
  - Is Member World: **no**
  - **Not:** Country flag *"denarapel_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TamarianSpecies
    - Name: Denara Pel
    - Gender: Female
    - +22 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Scout
      - Trait: Expertise: Biology
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"denarapel"*
      - Hero Recruit Message: **yes**
  - Set country flag *"denarapel_spawned"*
  - *Log: "Denara Pel Spawned"*
- **If the following is true:**
  - Years passed: at least 200
  - Country flag *"vidiian_sodality"* is set
  - Is Member World: **no**
  - **Not:** Country flag *"motura_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TamarianSpecies
    - Name: Motura
    - Gender: Male
    - +22 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Aggressive
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"motura"*
      - Hero Recruit Message: **yes**
  - Set country flag *"motura_spawned"*
  - *Log: "Motura Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.10.md) <- **this event**

## Flags set by this event

`denarapel`, `denarapel_spawned`, `motura`, `motura_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
