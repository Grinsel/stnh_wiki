# Ship of the Dead recovered

- **Type:** Event
- **ID:** `STH_galactic_war.131`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.131](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.131)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Ship of the Dead recovered (text key `STH_galactic_war.131.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_ship_of_the_dead_1` ([image](https://www.stnewhorizons.org/pictures/kdf_ship_dead_1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

The Ship of the Dead, the Duj Heg, has been discovered lying abandoned on the surface of some forgotten world. The engineers of the House of T'Kuvma have worked to restore the ancient vessel to its former glory a ship of extreme power ready to restore the glory back to the House and to the Empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"ship_of_dead_leader"*
- **The owner:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Ship Of The Dead Resting Place
    - Remember this as target *"ship_of_the_dead_resting_place"*

## Options (2)

1. Remain Klingon.
2. Scrap the ship.

## Option 1 of 2: Remain Klingon.

Button text key: `STH_galactic_war.131.a`

### Effects

- **The owner:**
  - Set country flag *"ship_of_dead_fleet_yes"*
- **Create a new fleet:**
  - Name: The Ship Of The Dead Fleet
  - **Settings:**
    - Uses Naval Capacity: **no**
    - Can Change Composition: **no**
  - **Effect:**
    - Transfer ownership to: Target "klingon empire"
    - **Create a new ship:**
      - Name: IKS Duj Heg
      - Random Existing Design: Sarcophagus Ship
      - Graphical Culture: Klingon
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Graphical Culture: Klingon
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey II
      - Graphical Culture: Klingon
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Raptor
      - Graphical Culture: Klingon
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Raider
      - Graphical Culture: Klingon
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Battlecruiser
      - Graphical Culture: Klingon
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Great House Warship
      - Graphical Culture: Klingon
    - Set Location: Root.Owner.Capital Scope
- **The newly created fleet:**
  - Set fleet flag *"ship_of_dead_fleet"*
  - Set Leader: Event Target:Ship Of Dead Leader
  - **Pick a random owned ship:**
    - **Where:**
      - Ship size is **Sarcophagus Ship**
    - Apply modifier **"Dedicated Named Vessel"**
    - Apply modifier **"The Infamous Ship of the Dead"**
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.102](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md) after 2 days

### Triggers events

- [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)

### Flags set

`ship_of_dead_fleet`, `ship_of_dead_fleet_yes`

## Option 2 of 2: Scrap the ship.

Button text key: `STH_galactic_war.131.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled

### Effects

- **The owner:**
  - Set country flag *"ship_of_dead_fleet_no"*
- **The owner:**
  - Gain Minerals +2500, Alloys +1050, Dilithium +20, Deuterium +50

### Flags set

`ship_of_dead_fleet_no`

## Triggered By (2)

Events that fire this event:

- [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md) - via its own effects (not a specific option)
- [An audiance with the House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.101.md) (`STH_galactic_war.101`) - via option 3 "Go recover your relic."

## Triggers (1)

Events this event fires:

- [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md) - from option 1

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`) <- **this event**

## Flags set by this event

`ship_of_dead_fleet`, `ship_of_dead_fleet_no`, `ship_of_dead_fleet_yes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
