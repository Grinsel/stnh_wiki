# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.29`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.29](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.29)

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

A dedicated Starfleet officer, Commander Archer's desire for his own command landed him in the center seat of an advanced starship. However, his quest for power and glory, and his ultimate desire to take over the Terran Empire were both his biggest strength and biggest weakness. Should Archer become a heroic Scientist capable of commanding a Flagship or a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.29 - Archer Choice"*

## Options (1)

1. Heroic Admiral

## Option 1 of 1: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Owner Species
  - Name: Jonathan Archer
  - Gender: Male
  - +38 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Xenophobe
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Ruthless
    - Trait: Vicious Rottweiler
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Change Leader Portrait: Jon Archer
    - Set leader flag *"sthero"*
    - Change Background Job: Test Pilot
    - **Change Leader Birthday:**
      - BIRTHDAY: 2112

### Flags set

`sthero`

## Flags set by this event

`sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
