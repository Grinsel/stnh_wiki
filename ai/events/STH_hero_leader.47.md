# Robert April

- **Type:** Event
- **ID:** `STH_hero_leader.47`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.47](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.47)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Robert April (text key `STH_hero_leader.47.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starbase_one` ([image](https://www.stnewhorizons.org/pictures/starbase_one.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Considered by many to be one of the most decorated captains in Starfleet history, Robert April was responsible for launching the careers of many of Starfleet's greats, such as Pike, Number One & the Enterprise herself. Not to be outshone by others April was considered a pioneer of Starfleet and a commanding presence amongst the Admiralty.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.47 - April Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Robert April
  - Gender: Male
  - +21 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Cautious
    - Trait: Scout
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"april"*
    - Set leader flag *"sthero"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: Robert April
    - Change Background Job: Starfleet Captain
    - **Change Leader Birthday:**
      - BIRTHDAY: 2195

### Flags set

`april`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Robert April
  - Gender: Male
  - +21 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Decisive Action
    - Trait: Squadron Leader
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"april"*
    - Set leader flag *"sthero"*
    - Hero Recruit Message: **yes**
    - Change Leader Portrait: Robert April
    - Change Background Job: Starfleet Captain
    - **Change Leader Birthday:**
      - BIRTHDAY: 2195

### Flags set

`april`, `sthero`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [Robert April](https://www.stnewhorizons.org/ai/events/STH_hero_leader.47.md) (`STH_hero_leader.47`) <- **this event**

## Flags set by this event

`april`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
