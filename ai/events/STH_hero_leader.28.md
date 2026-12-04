# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.28`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.28](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_terran_flag` ([image](https://www.stnewhorizons.org/pictures/terran_flag.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

James Tiberius Kirk was the descendant of late 19th century American naval officers and joined the Imperial Starfleet for sake of the prestige and power he could obtain in the military. One of his very first achievements was eliminating more than two hundred Imperial officers, including Captain Stephen Garrovick, in what is now known as 'The Farragut Incident'. Should Kirk become a heroic Scientist capable of commanding a Flagship or a heroic Admiral!?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.28 - Terran Kirk Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: James T Kirk
  - Gender: Male
  - +22 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Bloodthirsty
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jamesKirk"*
    - Change Leader Portrait: James T Kirk
    - Terran Hero Recruit Message: **yes**

### Flags set

`fixPortrait`, `jamesKirk`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: James T Kirk
  - Gender: Male
  - +22 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Bloodthirsty
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jamesKirk"*
    - Change Leader Portrait: James T Kirk
    - Terran Hero Recruit Message: **yes**

### Flags set

`fixPortrait`, `jamesKirk`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.15.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_hero_leader.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.14.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_leader.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.14.md)
- depth 1: [`STH_hero_leader.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.15.md)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.26.md) (`STH_hero_leader.26`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.27.md) (`STH_hero_leader.27`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.28.md) (`STH_hero_leader.28`) <- **this event**

## Flags set by this event

`fixPortrait`, `jamesKirk`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
