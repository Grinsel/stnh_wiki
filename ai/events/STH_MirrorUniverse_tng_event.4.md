# Admiral Harriman!

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.4`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Admiral Harriman! (text key `STH_MirrorUniverse_tng_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Emperor Sulu, I am honored to meet such a warrior, I have come to return to your service after my ship and I escaped captivity following the fall of Bajor to the Alliance.

I have learnt many secrets which would be of great interest to you and our Terran brothers.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"capital_location"*
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: John Harriman
  - Gender: Male
  - +45 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Cautious
    - Trait: Legendary Admiral
  - **Effect:**
    - Recruitable: **no**
    - Set leader flag *"johnharriman"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: John Harriman
    - Remember this as target *"johnharriman"*

## Options (2)

1. Welcome Back.
2. You're time here is done.

## Option 1 of 2: Welcome Back.

Button text key: `STH_MirrorUniverse_tng_event.3.a`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: John Harriman
  - Gender: Male
  - +45 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - **Traits:**
    - Trait: Cautious
    - Trait: Legendary Admiral
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"johnharriman"*
    - Set leader flag *"sthero"*
    - Set leader flag *"stnh_hero_leader"*
    - Change Leader Portrait: John Harriman
    - Remember this as target *"johnharriman"*
    - Set leader flag *"terran_hero_of_old"*
- **Create a new fleet:**
  - Name: ISS Enterprise NCC-1701-B
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: ISS Enterprise NCC-1701-B
      - Random Existing Design: Advanced Cruiser IIa
      - Graphical Culture: Terran
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"ISS_enterpriseB"*
        - Set ship flag *"legend_ship"*
        - Set ship flag *"legend_enterpriseB"*
        - Set ship flag *"preset_reg"*
        - Set ship flag *"terran_hero_ship"*
        - Apply modifier **"Hero Vessel"** for -1 days
        - Apply modifier **"Dedicated Named Vessel"** for -1 days
        - Apply modifier **"Enterprise-C"** for -1 days
        - Set Ship Registry: **no**
    - **Set Location:**
      - **Target:** event_target:capital_location
      - +5 Distance
      - +0 Angle
    - Assign leader: Target "johnharriman"
- Trigger event [STH_MirrorUniverse_tng_event.7](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) after 10 days (random delay up to 5 days)

### Triggers events

- [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`)

### Flags set

`ISS_enterpriseB`, `johnharriman`, `legend_enterpriseB`, `legend_ship`, `preset_reg`, `sthero`, `stnh_hero_leader`, `terran_hero_of_old`, `terran_hero_ship`

## Option 2 of 2: You're time here is done.

Button text key: `STH_MirrorUniverse_tng_event.3.b`

### Effects

- Set Empire Name: Terran Rebublic

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`)
- depth 5: [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md)
- depth 6: [Admiral Harriman!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.4.md) (`STH_MirrorUniverse_tng_event.4`) <- **this event**

## Flags set by this event

`ISS_enterpriseB`, `johnharriman`, `legend_enterpriseB`, `legend_ship`, `preset_reg`, `sthero`, `stnh_hero_leader`, `terran_hero_of_old`, `terran_hero_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
