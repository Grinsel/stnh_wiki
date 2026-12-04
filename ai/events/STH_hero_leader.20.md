# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.20`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.20](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Georgiou attended Starfleet Academy from 2220 to 2224, meeting and befriending other notable Starfleet admirals such as Christopher Pike, who described her as the sharpest tool in the shed and a force to be reckoned with. He also remembered her drinking Pike and their fellow cadets underneath the table, but also for having every Starfleet regulation down by the second week. As a young Lieutenant, Georgiou was serving aboard the USS Archimedes and was involved in numerous first contacts. As a rising star in the fleet, many knew it wouldn't be long before this promotion came about. Should Georgiou become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.20 - Georgiou Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Philippa Georgiou
  - Gender: Female
  - +23 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Description: Born in the early 2200s in Pulau Langkawi, Malaysia, Earth Georgiou was no stranger to loss and battle, yet remained optimistic and true to the ideals of the Federation.
  - Custom Catch Phrase: I was a Human who had seen a life of loss, but still chose hope.
  - **Traits:**
    - Trait: Fleet Logistician
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"philippaGeorgiou"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Philippa Georgiou
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Tactical Officer
    - **Change Leader Birthday:**
      - BIRTHDAY: 2202

### Flags set

`fixPortrait`, `philippaGeorgiou`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Philippa Georgiou
  - Gender: Female
  - +23 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Description: Born in the early 2200s in Pulau Langkawi, Malaysia, Earth Georgiou was no stranger to loss and battle, yet remained optimistic and true to the ideals of the Federation.
  - Custom Catch Phrase: I was a Human who had seen a life of loss, but still chose hope.
  - **Traits:**
    - Trait: Fleet Logistician
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"philippaGeorgiou"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Philippa Georgiou
    - Hero Recruit Message: **yes**
    - Change Background Job: Chief Tactical Officer
    - **Change Leader Birthday:**
      - BIRTHDAY: 2202

### Flags set

`fixPortrait`, `philippaGeorgiou`, `sthero`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.20.md) (`STH_hero_leader.20`) <- **this event**

## Flags set by this event

`fixPortrait`, `philippaGeorgiou`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
