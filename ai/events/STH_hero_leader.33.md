# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_leader.33`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.33](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Career decision to be made (text key `STH_hero_leader.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_sirenaCrew` ([image](https://www.stnewhorizons.org/pictures/sirenaCrew.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

Seven of Nine (full designation: Seven of Nine, Tertiary Adjunct of Unimatrix 01) was a former Borg drone, born Annika Hansen, a Human female. Assimilated by the Borg at the age of six, Seven was liberated by the crew of the USS Voyager in 2374. She was both a brilliant scientific mind and possessed considerable leadership skills forged through her service within the Fenris Rangers. Should Seven of Nine become a Scientist or an Admiral?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.33 - 7of9 Choice"*

## Options (2)

1. Heroic Admiral
2. Heroic Scientist

## Option 1 of 2: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- **Create a new leader:**
  - Class: Legendary Leader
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
    - **If the following is true:**
      - Is Tng Era: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2344
    - **If the following is true:**
      - Is Tng Era: **yes**
    - **Then do:**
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
    - **If the following is true:**
      - Is Tng Era: **no**
    - **Then do:**
      - **Change Leader Birthday:**
        - BIRTHDAY: 2344
    - **If the following is true:**
      - Is Tng Era: **yes**
    - **Then do:**
      - **Change Leader Birthday2:**
        - BIRTHDAY: 2344

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`sevenofnine`, `sthero1`

## Triggered By (1)

Events that fire this event:

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`)
- depth 9: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.33.md) (`STH_hero_leader.33`) <- **this event**

## Flags set by this event

`sevenofnine`, `sthero1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
