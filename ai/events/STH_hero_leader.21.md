# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.21`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.21](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Having been convinced to join Starfleet by renowned Starfleet admiral Alexander Marcus, Christopher Pike soon rose up the ranks, serving as a test pilot and served with distinction on at least three ships before earning this promotion. Brave and honourable Pike embodies what it means to be 'Starfleet'. Should Pike become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.21 - Pike Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Christopher Pike
  - Gender: Male
  - +24 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: Born in Mojave on Earth, Christopher Pike is considered to be the most decorated Starfleet Captain in the history of the service.
  - Custom Catch Phrase: Be Brave, Be Bold, Be Courageous
  - Background Ethic: Xenophile
  - **Traits:**
    - Trait: Elite Admiral
    - Trait: First Contact Specialist
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"christopherPike"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Christoper Pike
    - Hero Recruit Message: **yes**
    - Change Background Job: Test Pilot
    - **Change Leader Birthday:**
      - BIRTHDAY: 2219

### Flags set

`christopherPike`, `fixPortrait`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Christopher Pike
  - Gender: Male
  - +24 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: Born in Mojave on Earth, Christopher Pike is considered to be the most decorated Starfleet Captain in the history of the service.
  - Custom Catch Phrase: Be Brave, Be Bold, Be Courageous
  - Background Ethic: Xenophile
  - **Traits:**
    - Trait: Gale-Speed
    - Trait: Elite Admiral
    - Trait: Fleet Logistician
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"christopherPike"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Christoper Pike
    - Hero Recruit Message: **yes**
    - Change Background Job: Test Pilot
    - **Change Leader Birthday:**
      - BIRTHDAY: 2219

### Flags set

`christopherPike`, `fixPortrait`, `sthero`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.21.md) (`STH_hero_leader.21`) <- **this event**

## Flags set by this event

`christopherPike`, `fixPortrait`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
