# STH_hero_leader1.15

- **Type:** Event
- **ID:** `STH_hero_leader1.15`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.15](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.15)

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

- Country flag *"betazoid_houses"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "betazoidSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 170
  - Is Member World: **no**
  - **Not:** Country flag *"l_troi_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:BetazoidSpecies
    - Name: Lwaxana Troi
    - Gender: Female
    - +27 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Intellectual
      - Trait: Righteous
      - Trait: Expertise: Psionics
      - Trait: Ambassador
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"lwaxanatroi"*
      - Hero Recruit Message: **yes**
      - Change Leader Portrait: Lwaxana Troi
      - Change Background Job: Senior Ambassador
  - Set country flag *"l_troi_spawned"*
  - *Log: "Lwaxana Spawned"*
- **If the following is true:**
  - Years passed: 216
  - Is Member World: **no**
  - **Not:** Country flag *"elbrun_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:BetazoidSpecies
    - Name: Tam Elbrun
    - Gender: Male
    - +23 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Careful
      - Trait: Expertise: Psionics
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"tamelbrun"*
      - Hero Recruit Message: **yes**
  - Set country flag *"elbrun_spawned"*
  - *Log: "Tam Elbrun Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.15.md) <- **this event**

## Flags set by this event

`elbrun_spawned`, `l_troi_spawned`, `lwaxanatroi`, `tamelbrun`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
