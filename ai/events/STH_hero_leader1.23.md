# STH_hero_leader1.23

- **Type:** Event
- **ID:** `STH_hero_leader1.23`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.23](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.23)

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

- Country flag *"benzarian_commonwealth"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "benziteSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 214
  - Is Member World: **no**
  - **Not:** Country flag *"mordock_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:BenziteSpecies
    - Name: Mordock
    - Gender: Male
    - +22 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Meticulous
      - Trait: Expertise: Voidcraft
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"mordock"*
      - Hero Recruit Message: **yes**
  - Set country flag *"mordock_spawned"*
  - *Log: "Mordock Spawned"*
- **If the following is true:**
  - Years passed: 216
  - Is Member World: **no**
  - **Not:** Country flag *"mendon_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:BenziteSpecies
    - Name: Mendon
    - Gender: Male
    - +24 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Meticulous
      - Trait: Expertise: Voidcraft
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"mendon"*
      - Hero Recruit Message: **yes**
  - Set country flag *"mendon_spawned"*
  - *Log: "Mendon Spawned"*
- **If the following is true:**
  - Years passed: 222
  - Is Member World: **no**
  - **Not:** Country flag *"hoya_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:BenziteSpecies
    - Name: Hoya
    - Gender: Female
    - +23 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Meticulous
      - Trait: Expertise: Biology
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"hoya"*
      - Hero Recruit Message: **yes**
  - Set country flag *"hoya_spawned"*
  - *Log: "Hoya Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.23`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.23.md) <- **this event**

## Flags set by this event

`hoya`, `hoya_spawned`, `mendon`, `mendon_spawned`, `mordock`, `mordock_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
