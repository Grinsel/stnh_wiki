# Under attack from Reman Forces

- **Type:** Event
- **ID:** `STH_nemesis.9`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.9](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Under attack from Reman Forces (text key `STH_nemesis.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_reman1` ([image](https://www.stnewhorizons.org/pictures/reman1.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

The audacity of those Reman traitors knows no bounds, it appears they have managed to secure a number of attack ships from various sources and have launched an attack on our capital system. Whilst it appears only a very small section of the Reman population has dared to join in on this attack, we must not let this threat to our authority go unpunished.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Remus
  - Remember this as target *"remus_location"*
- **Create a new fleet:**
  - Name: Reman Rebel Fleet
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "romulan star empire"
  - **Create a new ship:**
    - Name: IRW Scimitar
    - Random Existing Design: Scimitar
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - **Create a new ship:**
    - Name: IRW Scthe
    - Random Existing Design: Scimitar
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - **Create a new ship:**
    - Name: IRW Slazeth
    - Random Existing Design: Scimitar
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - Transfer ownership to: Target "reman uprising country 1"
  - **Set Location:**
    - **Target:** event_target:remus_location
    - +100 Distance
    - Angle:
  - Assign leader: Target "reman rebel leader"
  - Set Fleet Stance: Aggressive
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
  - Set fleet flag *"reman_rebel_leadership"*
  - **Queue Actions:**
    - Orbit Planet: Event Target:Romulan Star Empire.Capital Scope
    - +0 Wait
- **Create a new fleet:**
  - Name: Reman Rebel Attack Fleet
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "romulan star empire"
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Graphical Culture: Romulan
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - Transfer ownership to: Target "reman uprising country 1"
  - **Set Location:**
    - **Target:** event_target:remus_location
    - +100 Distance
    - Angle:
  - Set Fleet Stance: Aggressive
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
  - Set fleet flag *"reman_rebel_fleet_1"*
  - **Queue Actions:**
    - Orbit Planet: Event Target:Romulan Star Empire.Capital Scope
    - +0 Wait

## Options (1)

1. Destroy those ships.

## Option 1 of 1: Destroy those ships.

Button text key: `STH_nemesis.9.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"reman_uprising_country_1"* is set
  - Establish Communications No Message: Event Target:Romulan Star Empire
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Gain 70 intel on Target "reman uprising country 1"

## Triggered By (1)

Events that fire this event:

- [A demand from the Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.7.md) (`STH_nemesis.7`) - via option 1 "Demand?! Suffer the wrath of a Romulan disruptor.", option 2 "Return to work Reman or your people will suffer."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`)
- depth 7: [A demand from the Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.7.md) (`STH_nemesis.7`)
- depth 8: [Under attack from Reman Forces](https://www.stnewhorizons.org/ai/events/STH_nemesis.9.md) (`STH_nemesis.9`) <- **this event**

## Flags set by this event

`reman_rebel_fleet_1`, `reman_rebel_leadership`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
