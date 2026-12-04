# Seven of Nine

- **Type:** Event
- **ID:** `STH_hero_leader.46`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.46](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.46)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Seven of Nine (text key `STH_hero_leader.46.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_seven_of_nine_01` ([image](https://www.stnewhorizons.org/pictures/seven_of_nine_01.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

It wasn't an easy conversation, but Seven had some high profile backers within the ranks of Starfleet and so, as a result the Admiralty have agreed that her exceptional skills and experience would only aid the Federation, offering her a fast-tracked position within the fleet.

## Options (3)

1. Heroic Admiral
2. Heroic Scientist
3. Ignore.

## Option 1 of 3: Heroic Admiral

Button text key: `sth_heroic_admiral`

### Effects

- Set country flag *"seven_of_nine_recruited"*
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
    - Recruitable: **yes**
    - Set leader flag *"sevenofnine"*
    - Change Leader Portrait: CharSevenofNine 01
    - Change Background Job: Ex Borg
    - Hero Recruit Message: **yes**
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

`seven_of_nine_recruited`, `sevenofnine`

## Option 2 of 3: Heroic Scientist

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
    - Recruitable: **yes**
    - Set leader flag *"sevenofnine"*
    - Set leader flag *"sthero1"*
    - Change Leader Portrait: CharSevenofNine 01
    - Change Background Job: Ex Borg
    - Hero Recruit Message: **yes**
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

`sevenofnine`, `sthero1`

## Option 3 of 3: Ignore.

Button text key: `STH_expedition.15.b`

**Tooltip:** *This is not necessarily the end of Seven's journey, she is a force of nature and is determined to do good in the STNH galaxy.* (key `STH_hero_leader.45.a.tooltip`)

## Triggered By (1)

Events that fire this event:

- [`STH_hero_leader.44`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.44.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 19.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)
- depth 18: [`STH_hero_leader.44`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.44.md)
- depth 19: [Seven of Nine](https://www.stnewhorizons.org/ai/events/STH_hero_leader.46.md) (`STH_hero_leader.46`) <- **this event**

## Flags set by this event

`seven_of_nine_recruited`, `sevenofnine`, `sthero1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
