# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.31`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.31](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.31)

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

Self-serving and cruel, few would have predicted Sato's rise to power. Before serving on the Enterprise, Sato had been a teacher in Brazil. Serving mainly as Captain Forrest's woman, Sato had previously been involved with Jonathan Archer but left him for Forrest when he was promoted to a position of higher power.

Should Sato become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.31 - Sato Choice"*

## Options (1)

1. Heroic Admiral

## Option 1 of 1: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Owner Species
  - Name: Hoshi Sato
  - Gender: Female
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophobe
  - **Traits:**
    - Trait: Duplicitous
    - Trait: Devious
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Change Leader Portrait: Hoshi Sato
    - Set leader flag *"sthero"*
    - Set leader flag *"hoshiSato"*

### Flags set

`hoshiSato`, `sthero`

## Flags set by this event

`hoshiSato`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
