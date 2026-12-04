# STH_hero_leader.name

- **Type:** Event
- **ID:** `STH_hero_leader_tng_mu.33`
- **Listed in:** [Events > STH_hero_leader_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.33](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_tng_mu&selectedEvent=STH_hero_leader_tng_mu.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_tng_mu` (faction: generic, category: misc, 13 events)
- **Title:** STH_hero_leader.name (as shown in the wiki's event list; text key `STH_hero_leader.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_sirenaCrew` ([image](https://www.stnewhorizons.org/pictures/sirenaCrew.webp))
- **Source file:** `STH_tng_mu_scenario_hero_leader_events.txt`

## Description

Seven of Nine (full designation: Seven of Nine, Tertiary Adjunct of Unimatrix 01) was a former Borg drone, born Annika Hansen, a Human female. Assimilated by the Borg at the age of six, Seven was liberated by the crew of the USS Voyager in 2374. She was both a brilliant scientific mind and possessed considerable leadership skills forged through her service within the Fenris Rangers. Should Seven of Nine become a Scientist or an Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader_tng_mu.33 - 7of9 Choice"*

## Options (2)

1. Heroic Admiral
2. Heroic Scientist

## Option 1 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Seven Of Nine
  - Gender: Female
  - +35 Set Age
  - +3 Skill
  - Custom Description: As a young girl Annika Hanson was captured and assimilated by the Borg, following her liberation she has become a strong-willed and brilliant individual.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Ex-Borg
    - Trait: Hero
    - Trait: Wizkid
  - **Effect:**
    - Set leader flag *"sevenofnine"*
    - Change Leader Portrait: CharSevenofNine 02
    - Change Background Job: Ex Borg
    - **Change Leader Birthday2:**
      - BIRTHDAY: 2344

### Flags set

`sevenofnine`

## Option 2 of 2: Heroic Scientist

Button text key: `sth_heroic_scientist`

### Effects

- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:HumanSpecies
  - Name: Seven Of Nine
  - Gender: Female
  - +35 Set Age
  - +3 Skill
  - Custom Description: As a young girl Annika Hanson was captured and assimilated by the Borg, following her liberation she has become a strong-willed and brilliant individual.
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Ex-Borg
    - Trait: Spark of Genius
    - Trait: Meticulous
  - **Effect:**
    - Set leader flag *"sevenofnine"*
    - Set leader flag *"sthero1"*
    - Change Leader Portrait: CharSevenofNine 02
    - Change Background Job: Ex Borg
    - **Change Leader Birthday2:**
      - BIRTHDAY: 2344

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`sevenofnine`, `sthero1`

## Flags set by this event

`sevenofnine`, `sthero1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
