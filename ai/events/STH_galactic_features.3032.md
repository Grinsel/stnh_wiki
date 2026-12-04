# Time is going to hunt you down... and make the kill

- **Type:** Event
- **ID:** `STH_galactic_features.3032`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3032](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3032)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Time is going to hunt you down... and make the kill (text key `STH_galactic_features.3032.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_generations1` ([image](https://www.stnewhorizons.org/pictures/nexus_ship_battle.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Back in orbit of the planet, an old Klingon Bird-of-Prey decloaks and opens fire on the Starfleet ship taking it by surprise. The Klingon ship is captained by the Duras Sisters, Lursa and Be'tor who would love nothing better than to take down a Starfleet ship by notorious means.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Generations Crash Selected
  - Remember this as target *"generations_veridian_location"*

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_galactic_features.3032.a`

### Effects

- Set country flag *"generations_battle_flag"*
- **Create a new country:**
  - Name: House Of Duras Rebels
  - Ship Prefix: IKS
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:KlingonSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek Houses
      - File: Ho Duras.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - black
      - green
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
- **The newly created country:**
  - Set country flag *"duras_rebellion_country"*
  - Set country flag *"sth_event_country"*
  - Remember this globally as target *"duras_rebellion_country"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - Establish Communications No Message: Root
- **Create a new fleet:**
  - Name: Lursa And B'Etor
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "klingon empire"
  - **Create a new ship:**
    - Name: IKS Q'Uarath
    - Random Existing Design: Bird-of-Prey IV
    - Graphical Culture: Klingon
    - Prefix: **no**
  - **The newly created ship:**
    - Apply modifier **"Lursa and Beta Bird-of-Prey"** for 360 days
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey IV
    - Graphical Culture: Klingon
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey IV
    - Graphical Culture: Klingon
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey IV
    - Graphical Culture: Klingon
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey
    - Graphical Culture: Klingon
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey
    - Graphical Culture: Klingon
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey
    - Graphical Culture: Klingon
    - Prefix: **no**
  - Transfer ownership to: Target "duras rebellion country"
  - **Set Location:**
    - **Target:** event_target:generations_veridian_location
    - +50 Distance
    - Angle:
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:KlingonSpecies
      - Gender: Female
      - Name: Lursa
      - +4 Skill
      - +39 Set Age
      - **Traits:**
        - Trait: Fleeting
        - Trait: Unyielding
      - **Effect:**
        - Change Leader Portrait: CharLursa
  - Assign leader: last_created_leader
  - Set Fleet Stance: Aggressive
  - Set fleet flag *"duras_rebellion_fleet"*
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"veridian_fleet"* is set
  - Set Event Locked: **no**

### Flags set

`duras_rebellion_country`, `duras_rebellion_fleet`, `generations_battle_flag`, `sth_event_country`

## Triggered By (1)

Events that fire this event:

- [It's like a predator; it's stalking you](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3031.md) (`STH_galactic_features.3031`) - via option 1 "The doctor must be stopped."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [It's like a predator; it's stalking you](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3031.md) (`STH_galactic_features.3031`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [It's like a predator; it's stalking you](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3031.md) (`STH_galactic_features.3031`)
- depth 1: [Time is going to hunt you down... and make the kill](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3032.md) (`STH_galactic_features.3032`) <- **this event**

## Flags set by this event

`duras_rebellion_country`, `duras_rebellion_fleet`, `generations_battle_flag`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
