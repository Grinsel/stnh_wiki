# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader_tng_mu.24`
- **Listed in:** [Events > STH_hero_leader_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.24](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_tng_mu` (faction: generic, category: misc, 13 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_tng_mu_scenario_hero_leader_events.txt`

## Description

John Harriman II, son of former Commander-in-chief 'Blackjack' Harriman, is an exceptional student who has risen up the ranks rapidly - in only a small part due to his father's influence. Born onboard the USS Sea of Tranquility, Harriman has spent only weeks planetside with most of his life spent onboard starships. Now, with his training complete, should Harriman become a Scientist capable of commanding a Flagship, or instead a heroic Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader_tng_mu.24 - Harriman Choice"*

## Options (2)

1. Heroic Scientist
2. Heroic Admiral

## Option 1 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: John Harriman
  - Gender: Male
  - +26 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Militarist
  - Custom Description: As a child in grade school, Harriman read about the legendary missions of the crew of the original Federation starship Enterprise, one day hoping to emulate his heroes.
  - Custom Catch Phrase: It wont be installed until Tuesday.
  - **Traits:**
    - Trait: Cautious
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"johnharriman"*
    - Set leader flag *"sthero"*
    - Terran Hero Recruit Message: **yes**
    - Change Leader Portrait: John Harriman
    - Change Background Job: Chief Science Officer

### Flags set

`johnharriman`, `sthero`

## Option 2 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: John Harriman
  - Gender: Male
  - +26 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Background Ethic: Militarist
  - Custom Description: As a child in grade school, Harriman read about the legendary missions of the crew of the original Federation starship Enterprise, one day hoping to emulate his heroes.
  - Custom Catch Phrase: It wont be installed until Tuesday.
  - **Traits:**
    - Trait: Cautious
    - Trait: Hero
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"johnharriman"*
    - Set leader flag *"sthero"*
    - Terran Hero Recruit Message: **yes**
    - Change Leader Portrait: John Harriman
    - Change Background Job: Chief Science Officer

### Flags set

`johnharriman`, `sthero`

## Flags set by this event

`johnharriman`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
