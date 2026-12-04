# Captain Killy?

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.6`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Captain Killy? (text key `STH_MirrorUniverse_tng_event.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Out of my way... do you not see before you a legend of the glorious Empire of old? Yet I return home to find the empire in ruins and our power all but gone, but fear not for I have news that could very well change the course of our history.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Give Technology:**
  - Tech: Advanced Cruiser Blueprints
  - Message: **no**
- Remove country flag *"drydock_fed_advanced_cruiser_crossfield"*
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"capital_location"*
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Sylvia 'Killy' Tilly
  - Gender: Female
  - +38 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Legendary Admiral
    - Trait: Bloodthirsty
  - **Effect:**
    - Recruitable: **no**
    - Set leader flag *"sylviatilly"*
    - Set leader flag *"assassination_priority"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Sylvia Tilly
    - Remember this as target *"sylviatilly"*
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
  - Name: Sylvia 'Killy' Tilly
  - Gender: Female
  - +38 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Legendary Admiral
    - Trait: Bloodthirsty
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"sylviatilly"*
    - Set leader flag *"assassination_priority"*
    - Set leader flag *"sthero"*
    - Change Leader Portrait: Sylvia Tilly
    - Remember this as target *"sylviatilly"*
    - Set leader flag *"terran_hero_of_old"*
- **Create a new fleet:**
  - Name: ISS Discovery NCC-1031
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: ISS Discovery NCC-1031
      - Random Existing Design: Advanced Cruiser
      - Graphical Culture: Terran
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"ISS_discovery"*
        - Set ship flag *"legend_ship"*
        - Set ship flag *"legend_discovery"*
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
    - Assign leader: Target "sylviatilly"
- Set country flag *"drydock_fed_advanced_cruiser_crossfield"*
- Trigger event [STH_MirrorUniverse_tng_event.7](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) after 10 days (random delay up to 5 days)

### Triggers events

- [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`)

### Flags set

`assassination_priority`, `drydock_fed_advanced_cruiser_crossfield`, `ISS_discovery`, `legend_discovery`, `legend_ship`, `preset_reg`, `sthero`, `sylviatilly`, `terran_hero_of_old`, `terran_hero_ship`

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
- depth 6: [Captain Killy?](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.6.md) (`STH_MirrorUniverse_tng_event.6`) <- **this event**

## Flags set by this event

`assassination_priority`, `drydock_fed_advanced_cruiser_crossfield`, `ISS_discovery`, `legend_discovery`, `legend_ship`, `preset_reg`, `sthero`, `sylviatilly`, `terran_hero_of_old`, `terran_hero_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
