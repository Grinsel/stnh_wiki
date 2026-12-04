# STH_hero_leader2.11

- **Type:** Event
- **ID:** `STH_hero_leader2.11`
- **Listed in:** [Events > STH_hero_leader2](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader2&selectedEvent=STH_hero_leader2.11](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader2&selectedEvent=STH_hero_leader2.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader2` (faction: generic, category: misc, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_leader_events2.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set
- Is Member World: **no**
- Target "vortaSpecies" exists
- Target "jemHadarSpecies" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Years passed: at least 10
  - **Not:** Country flag *"deyosIvorta_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Deyos I
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: First Contact Specialist
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"deyosIvorta"*
      - Generic Hero Recruit Message: **yes**
  - Set country flag *"deyosIvorta_spawned"*
  - *Log: "Deyos I Spawned"*
- **If the following is true:**
  - Years passed: at least 5
  - **Not:** Country flag *"weyounIvorta_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:VortaSpecies
    - Name: Weyoun
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Intellectual
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"weyounIvorta"*
      - Vorta Hero Recruit Message: **yes**
      - Change Leader Portrait: CharWeyoun
  - Set country flag *"weyounIvorta_spawned"*
  - *Log: "Weyoun I Spawned"*
- **If the following is true:**
  - Years passed: at least 10
  - **Not:** Country flag *"keevanvorta_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VortaSpecies
    - Name: Keevan
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Logician
      - Trait: Meticulous
      - Trait: Trickster
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"keevanIvorta"*
      - Vorta Hero Recruit Message: **yes**
  - Set country flag *"keevanvorta_spawned"*
  - *Log: "Keevan Spawned"*
- **If the following is true:**
  - Years passed: at least 230
  - **Not:** Country flag *"yelgrunvorta_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:VortaSpecies
    - Name: Yelgrun
    - Gender: Male
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Musician
      - Trait: Trickster
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"yelgrunvorta"*
      - Generic Hero Recruit Message: **yes**
  - Set country flag *"yelgrunvorta_spawned"*
  - *Log: "Yelgrun Spawned"*
- **If the following is true:**
  - Years passed: at least 100
  - **Not:** Country flag *"eris1vorta_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:VortaSpecies
    - Name: Eris
    - Gender: Female
    - +2 Set Age
    - +2 Skill
    - **Traits:**
      - Trait: Scientist Psionic
      - Trait: Meticulous
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"eris1vorta"*
      - Generic Hero Recruit Message: **yes**
  - Set country flag *"eris1vorta_spawned"*
  - *Log: "Eris Spawned"*
- **If the following is true:**
  - Years passed: at least 200
  - **Not:** Country flag *"ometiklanjem_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:JemHadarSpecies
    - Name: Omet'Iklan
    - Gender: Male
    - +2 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Hero
      - Trait: Honoured Elder
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"ometiklanjem"*
      - Generic Hero Recruit Message: **yes**
  - Set country flag *"ometiklanjem_spawned"*
  - *Log: "Omet'iklan Spawned"*
- **If the following is true:**
  - Years passed: at least 230
  - **Not:** Country flag *"goranagarjem_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:JemHadarSpecies
    - Name: Goran'Agar
    - Gender: Male
    - +1 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Resilient
      - Trait: Honoured Elder
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"goranagarjem"*
      - Generic Hero Recruit Message: **yes**
  - Set country flag *"goranagarjem_spawned"*
  - *Log: "Goran'Agar Spawned"*
- **If the following is true:**
  - Years passed: at least 230
  - **Not:** Country flag *"ixtanaraxjem_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: General
    - Species: Event Target:JemHadarSpecies
    - Name: Ixtana'Rax
    - Gender: Male
    - +1 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Honoured Elder
      - Trait: Glory Seeker
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"ixtanaraxjem"*
      - Generic Hero Recruit Message: **yes**
  - Set country flag *"ixtanaraxjem_spawned"*
  - *Log: "Ixtana'Rax Spawned"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader2.11`](https://www.stnewhorizons.org/ai/events/STH_hero_leader2.11.md) <- **this event**

## Flags set by this event

`deyosIvorta`, `deyosIvorta_spawned`, `eris1vorta`, `eris1vorta_spawned`, `goranagarjem`, `goranagarjem_spawned`, `ixtanaraxjem`, `ixtanaraxjem_spawned`, `keevanIvorta`, `keevanvorta_spawned`, `ometiklanjem`, `ometiklanjem_spawned`, `weyounIvorta`, `weyounIvorta_spawned`, `yelgrunvorta`, `yelgrunvorta_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
