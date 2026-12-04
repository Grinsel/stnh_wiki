# STH_hero_leader1.19

- **Type:** Event
- **ID:** `STH_hero_leader1.19`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.19](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.19)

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

- Country flag *"qomar_planetary_alliance"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "qomarSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 200
  - Country flag *"qomar_planetary_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "qomarSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:QomarSpecies
    - Name: Koru
    - Gender: Male
    - +55 Set Age
    - +4 Skill
    - **Traits:**
      - Trait: Doctor
      - Trait: Archaeologist
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"qomar_koru"*
      - Hero Recruit Message: **yes**
- **If the following is true:**
  - Years passed: 190
  - Country flag *"qomar_planetary_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "qomarSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:QomarSpecies
    - Name: Abarca
    - Gender: Male
    - +60 Set Age
    - +4 Skill
    - **Traits:**
      - Trait: Genius: Field Manipulation
      - Trait: Intellectual
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"qomar_abarca"*
      - Hero Recruit Message: **yes**
- **If the following is true:**
  - Years passed: 225
  - Country flag *"qomar_planetary_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "qomarSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:QomarSpecies
    - Name: Azen
    - Gender: Female
    - +23 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Genius: Computing and Synthetics
      - Trait: Intellectual
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"qomar_azen"*
      - Hero Recruit Message: **yes**
- **If the following is true:**
  - Years passed: 215
  - Country flag *"qomar_planetary_alliance"* is set
  - Is Member World: **no**
  - **Any Owned Pop Species:**
    - Species class is **Humanoid**
  - Target "qomarSpecies" exists
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:QomarSpecies
    - Name: Tincoo
    - Gender: Female
    - +25 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Fleet Logistician
      - Trait: Eager
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"qomar_tincoo"*
      - Hero Recruit Message: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.19`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.19.md) <- **this event**

## Flags set by this event

`qomar_abarca`, `qomar_azen`, `qomar_koru`, `qomar_tincoo`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
