# Reinforcements arrive for the Smugglers

- **Type:** Event
- **ID:** `STH_galactic_features.3106`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3106](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3106)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Reinforcements arrive for the Smugglers (text key `STH_galactic_features.3106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The smuggler ship manages to send a feedback pulse which disrupts \[mugato_ship.GetName\]'s tractor beam. To make matters worse they manage to send out a call for aid and are joined by a band of mercenaries. Keen to avoid capture and relinquishing their prize specimens they prepare to attack our ships.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Mugato World Planet
  - Remember this as target *"mugato_world_planet"*
  - **Create a new country:**
    - Name: NAME Pirates
    - Type: Pirate
    - Species: Event Target:OrionSpecies
    - Name List: PRT1
    - **Flag:**
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - black
        - black
        - null
        - null
    - **Effect:**
      - Remember this as target *"mugato_smugglers"*
      - Set country flag *"mugato_smugglers"*
      - Set country flag *"sth_event_country"*
  - **Target "mugato smugglers":**
    - Rename to **""**
    - Randomize Flag Symbol: Pirate
    - **For every country:**
      - Establish Communications No Message: Prev

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_galactic_features.3106.a`

### Effects

- **Target "mugato smugglers":**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:OrionSpecies
    - Name:
    - +1 Skill
- **Create a new fleet:**
  - Name: NAME Pirate Fleet
  - **Effect:**
    - Transfer ownership to: Target "mugato smugglers"
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: fewer than 10
    - **Then do:**
      - Create Pirate Ships 0: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 10
        - Years passed: fewer than 20
    - **Then do:**
      - Create Pirate Ships 1: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 20
        - Years passed: fewer than 30
    - **Then do:**
      - Create Pirate Ships 2: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 30
        - Years passed: fewer than 40
    - **Then do:**
      - Create Pirate Ships 3: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 40
        - Years passed: fewer than 50
    - **Then do:**
      - Create Pirate Ships 4: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 50
        - Years passed: fewer than 60
    - **Then do:**
      - Create Pirate Ships 5: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 60
        - Years passed: fewer than 70
    - **Then do:**
      - Create Pirate Ships 6: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 70
        - Years passed: fewer than 80
    - **Then do:**
      - Create Pirate Ships 7: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 80
        - Years passed: fewer than 90
    - **Then do:**
      - Create Pirate Ships 8: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: at least 90
        - Years passed: fewer than 100
    - **Then do:**
      - Create Pirate Ships 9: **yes**
    - **If the following is true:**
      - **Target "pirate system":**
        - Years passed: more than 100
    - **Then do:**
      - Create Pirate Ships 10: **yes**
    - Assign leader: last_created_leader
    - Set Location: Event Target:Mugato World Planet
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - Set fleet flag *"mugato_smuggler_fleet"*
    - +500 Set Aggro Range

### Flags set

`mugato_smuggler_fleet`

## Triggered By (1)

Events that fire this event:

- [Smuggler Ring Found](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3104.md) (`STH_galactic_features.3104`) - via option 1 "Tractor beam, lowest tractor factor!"

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Smuggler Ring Found](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3104.md) (`STH_galactic_features.3104`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Smuggler Ring Found](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3104.md) (`STH_galactic_features.3104`)
- depth 1: [Smugglers Captured](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3105.md) (`STH_galactic_features.3105`)
- depth 1: [Reinforcements arrive for the Smugglers](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3106.md) (`STH_galactic_features.3106`) <- **this event**

## Flags set by this event

`mugato_smuggler_fleet`, `mugato_smugglers`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
