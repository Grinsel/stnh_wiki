# STH_hero_leader1.24

- **Type:** Event
- **ID:** `STH_hero_leader1.24`
- **Listed in:** [Events > STH_hero_leader1](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.24](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader1&selectedEvent=STH_hero_leader1.24)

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

- Country flag *"zakdorn_alliance"* is set
- **Any Owned Pop Species:**
  - Species class is **Humanoid**
- Target "zakdornSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: 181
  - Is Member World: **no**
  - **Not:** Country flag *"sirnakolrami_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:ZakdornSpecies
    - Name: Sirna Kolrami
    - Gender: Male
    - +23 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Architectural Interest
      - Trait: Renowned Athlete
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"sirnakolrami"*
      - Hero Recruit Message: **yes**
  - Set country flag *"sirnakolrami_spawned"*
  - *Log: "Kolrami Spawned"*
- **If the following is true:**
  - Years passed: 171
  - Is Member World: **no**
  - **Not:** Country flag *"klimdokachin_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:ZakdornSpecies
    - Name: Klim Dokachin
    - Gender: Male
    - +34 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Retired Fleet Officer
      - Trait: Righteous
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"klimdokachin"*
      - Hero Recruit Message: **yes**
  - Set country flag *"klimdokachin_spawned"*
  - *Log: "Dokachin Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader1.24`](https://www.stnewhorizons.org/ai/events/STH_hero_leader1.24.md) <- **this event**

## Flags set by this event

`klimdokachin`, `klimdokachin_spawned`, `sirnakolrami`, `sirnakolrami_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
