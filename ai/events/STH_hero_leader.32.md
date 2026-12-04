# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.32`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.32](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.32)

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

Very few people could be considered as determined as Erika Hernandez. Having been passed up for command of Earth's first warp 5 starship, Hernandez vowed never to come in second place again and that she would take any means to ensure this she never did. Should Hernandez become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.32 - Hernandez Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name: Erika Hernandez
  - Gender: Female
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophobe
  - **Traits:**
    - Trait: Taskmaster
    - Trait: Resilient
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Change Leader Portrait: Erika Hernandez
    - Set leader flag *"sthero"*
    - Set leader flag *"erikahernandez"*

### Flags set

`erikahernandez`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Owner Species
  - Name: Erika Hernandez
  - Gender: Female
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophobe
  - **Traits:**
    - Trait: Taskmaster
    - Trait: Resilient
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Change Leader Portrait: Erika Hernandez
    - Set leader flag *"sthero"*
    - Set leader flag *"erikahernandez"*

### Flags set

`erikahernandez`, `sthero`

## Flags set by this event

`erikahernandez`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
