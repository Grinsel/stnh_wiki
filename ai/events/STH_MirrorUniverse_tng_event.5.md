# Admiral Pike!

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.5`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Admiral Pike! (text key `STH_MirrorUniverse_tng_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

So you thought me dead did Sulu? I am afraid you are not so lucky and I am not so easy to kill, but fear not my Emperor, as I am not hear to claim my rightful revenge on those who tried to have me killed, I am here to help you rebuild our Empire and to help us retake our rightful place at the top of the food chain.

Long live the Empire!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"capital_location"*
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Christopher Pike
  - Gender: Male
  - +72 Set Age
  - +5 Skill
  - **Traits:**
    - Trait: Ruthless
    - Trait: Legendary Admiral
  - **Effect:**
    - Recruitable: **no**
    - Set leader flag *"christopherPike"*
    - Set leader flag *"assassination_priority"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Pike (Old)
    - Remember this as target *"christopherPike"*
    - Set leader flag *"terran_hero_of_old"*

## Options (2)

1. Welcome Back.
2. You're time here is done.

## Option 1 of 2: Welcome Back.

Button text key: `STH_MirrorUniverse_tng_event.3.a`

### Effects

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Christopher Pike
  - Gender: Male
  - +72 Set Age
  - +5 Skill
  - **Traits:**
    - Trait: Ruthless
    - Trait: Legendary Admiral
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"christopherPike"*
    - Set leader flag *"assassination_priority"*
    - Set leader flag *"sthero"*
    - Set leader flag *"terran_hero_of_old"*
    - Change Leader Portrait: Pike (Old)
    - Remember this as target *"christopherPike"*
- **Create a new fleet:**
  - Name: ISS Enterprise NCC-1701
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: ISS Enterprise NCC-1701
      - Random Existing Design: Heavy Cruiser IV
      - Graphical Culture: Terran
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"ISS_enterprise"*
        - Set ship flag *"legend_ship"*
        - Set ship flag *"legend_enterprise"*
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
    - Assign leader: Target "christopherPike"
- Trigger event [STH_MirrorUniverse_tng_event.7](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) after 10 days (random delay up to 5 days)

### Triggers events

- [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`)

### Flags set

`assassination_priority`, `christopherPike`, `ISS_enterprise`, `legend_enterprise`, `legend_ship`, `preset_reg`, `sthero`, `terran_hero_of_old`, `terran_hero_ship`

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
- depth 6: [Admiral Pike!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.5.md) (`STH_MirrorUniverse_tng_event.5`) <- **this event**

## Flags set by this event

`assassination_priority`, `christopherPike`, `ISS_enterprise`, `legend_enterprise`, `legend_ship`, `preset_reg`, `sthero`, `terran_hero_of_old`, `terran_hero_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
