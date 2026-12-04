# Of Pirates Current

- **Type:** Event
- **ID:** `anomaly.3114`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3114](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3114)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Of Pirates Current (text key `anomaly.3114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Upon arriving in the \[From.GetName\] system, it becomes clear that the \[Root.GetName\] is too late.

A pirate fleet of unknown origin discovered the straying battlefield some time ago, and cannibalized it to build a base on a nearby asteroid.

Our search ends, as a violent confrontation seems unavoidable.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Star flag *"wrecked_fleet_system"* is set
- **The owner:**
  - Event chain *"wrecked_fleet_chain"* is active
  - Country flag *"wrecker_pirates"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"owner_species"*
  - Remove Point Of Interest: Wrecked Fleet Poi
  - **Add Event Chain Counter:**
    - Event Chain: Wrecked Fleet Chain
    - Counter: Battlefield Investigated
    - `amount = 1`
- **The source:**
  - Remove star flag *"wrecked_fleet_system"*
  - **Random System Planet:**
    - **Where:**
      - Is Asteroid: **yes**
    - Remember this as target *"wrecker_asteroid"*
- **The owner:**
  - **Create a new country:**
    - Name: NAME Wreckers
    - Type: Faction
    - Name List: PRT1
    - Auto Delete: **no**
    - **Flag:**
      - **Icon:**
        - Category: Pirate
        - File: Flag Pirate 7.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - red
        - red
        - null
        - null
    - Day Zero Contact: **no**
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - Remember this as target *"wreckers"*
  - Set country flag *"wreckers_flag"*
  - **Set Relation Flag:**
    - Who: Event Target:Owner Species
    - Flag: Wrecker Relation
  - **Create a new fleet:**
    - Name: NAME Wrecker Base
    - **Effect:**
      - Transfer ownership to: Target "wreckers"
      - **Create a new ship:**
        - Name: NAME Patchwork Paradise
        - Design: NAME Pirate Nest
        - Graphical Culture: Pirate 01
      - Set Location: Event Target:Wrecker Asteroid
      - Set fleet flag *"wrecker_base_flag"*
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:Owner Species
    - Name:
    - +2 Skill
  - **Create a new fleet:**
    - Name: NAME Wreckers
    - **Effect:**
      - Transfer ownership to: Target "wreckers"
      - **Create Ship Design:**
        - Design: Yridian Destroyer
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
      - **Create Ship Design:**
        - Design: Yridian Destroyer
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
      - **Create Ship Design:**
        - Design: Amarie Cruiser
      - **Create a new ship:**
        - Name:
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
      - Assign leader: last_created_leader
      - Set Location: Event Target:Wrecker Asteroid

## Options (1)

1. Battlestations!

## Option 1 of 1: Battlestations!

Button text key: `BATTLESTATIONS`

### Effects

- **The owner:**
  - End event chain: *"wrecked_fleet_chain"*
- ***Behind the scenes:***
  - **Target "wreckers":**
    - **Set Faction Hostility:**
      - Become hostile towards yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Flags set by this event

`wrecker_base_flag`, `wreckers_flag`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
