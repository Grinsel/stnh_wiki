# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.22`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.22](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

James Tiberius Kirk was the descendant of late 19th century American frontier pioneers and was inspired to join Starfleet due to the actions of his father. During his time in the Command Training Program, Kirk became famous for being the only cadet in history to beat the 'no-win' Kobayashi Maru scenario, and earning a commendation for original thinking. Should Kirk become a heroic Scientist capable of commanding a Flagship or a heroic Admiral!?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.22 - Kirk Choice"*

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
  - +25 Set Age
  - +3 Skill
  - Background Ethic: Egalitarian
  - Custom Description: Born in Iowa, Earth to George and Winona Kirk, it didn't take long for James 'Jim' Kirk to take to space and make his mark, boldly going where no man had gone before.
  - Custom Catch Phrase: To boldly go where no man has gone before.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Elite Admiral
    - Trait: Wizkid
    - Trait: Aggressive
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jamesKirk"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: CharKirk 02
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Recruit
    - **Change Leader Birthday:**
      - BIRTHDAY: 2233

### Flags set

`fixPortrait`, `jamesKirk`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: James T Kirk
  - Gender: Male
  - +26 Set Age
  - +3 Skill
  - Randomize Traits: **no**
  - Background Ethic: Egalitarian
  - Custom Description: Born in Iowa, Earth to George and Winona Kirk, it didn't take long for James 'Jim' Kirk to take to space and make his mark, boldly going where no man had gone before.
  - Custom Catch Phrase: To boldly go where no man has gone before.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Elite Admiral
    - Trait: Wizkid
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"jamesKirk"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: CharKirk 02
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Recruit
    - **Change Leader Birthday:**
      - BIRTHDAY: 2233

### Flags set

`fixPortrait`, `jamesKirk`, `sthero`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 55 events linked by triggering. Chain start: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_hero_leader.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.1.md)
- depth 1: [`STH_hero_leader.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.10.md)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.22.md) (`STH_hero_leader.22`) <- **this event**

## Flags set by this event

`fixPortrait`, `jamesKirk`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
