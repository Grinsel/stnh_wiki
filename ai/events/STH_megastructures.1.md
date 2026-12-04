# Starship Reclamation

- **Type:** Event
- **ID:** `STH_megastructures.1`
- **Listed in:** [Events > STH_megastructures](https://www.stnewhorizons.org/ai/events/groups/sth-megastructures.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.1](https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_megastructures` (faction: generic, category: misc, 14 events)
- **Title:** Starship Reclamation (text key `STH_megastructures.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starship_debris` ([image](https://www.stnewhorizons.org/pictures/starship_debris.webp))
- **Source file:** `STH_megastructure_events.txt`

## Description

The decommissioned Starship \[disbanded_ship.GetName\] has arrived at our Starfleet Surplus station ready to be broken down and scrapped. Our teams will attempt to recover and return as much of the constituent parts to our resource pool as possible.

## Trigger Conditions

The event can only fire if:

- Starfleet Graphical Culture: **yes**
- Has Recycle Megastructure 1: **yes**
- **FROM:**
  - Ship class is **Military Ship**
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Nor-Class Station**
    - Ship size is **Deep Space Station**
    - Ship size is **Shuttle**
    - Ship size is **Shuttle II**
    - Ship size is **Shuttle II**
    - Ship size is **Shuttle III**
    - Ship size is **Runabout**
    - Ship size is **Runabout II**
    - Ship size is **Fighter Wing**
    - Ship size is **Fighter Wing II**
    - Ship size is **Fighter Wing III**
    - Ship size is **Light Escort**
    - Ship size is **Patrol Frigate**
    - Ship size is **Destroyer**
    - Ship size is **Cruiser**
    - Ship size is **Battlecruiser**
    - Ship size is **Battleship**
    - Ship size is **Heavy Escort**
    - Ship size is **Assault Cruiser**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_megastructures.1"*
- **FROM:**
  - Remember this as target *"disbanded_ship"*
- Remember this as target *"disbanding_country"*

## Options (12)

1. The Starship has served us well.
2. The Starship has served us well.
3. The Starship has served us well.
4. The Starship has served us well.
5. The Starship has served us well.
6. The Starship has served us well.
7. The Starship has served us well.
8. The Starship has served us well.
9. The Starship has served us well.
10. The Starship has served us well.
11. The Starship has served us well.
12. Cancel.

## Option 1 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Frigate Ship Size: **yes**

### Effects

- Fed Frigate Refund: **yes**

## Option 2 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Scout Ship Size: **yes**

### Effects

- Fed Scout Refund: **yes**

## Option 3 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Light Cruiser Ship Size: **yes**

### Effects

- Fed L Cruisers Refund: **yes**

## Option 4 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Explorer Ship Size: **yes**

### Effects

- Fed Explorers Refund: **yes**

## Option 5 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Mmv Ship Size: **yes**

### Effects

- Fed Mmv Refund: **yes**

## Option 6 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Heavy Cruiser Ship Size: **yes**

### Effects

- Fed Heavy Cruiser Refund: **yes**

## Option 7 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Exploration Ship Size: **yes**

### Effects

- Fed Exploration Cruiser Refund: **yes**

## Option 8 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Escort Ship Size: **yes**

### Effects

- Fed Escorts Refund: **yes**

## Option 9 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Advanced Cruiser Ship Size: **yes**

### Effects

- Fed Adv Cruiser Refund: **yes**

## Option 10 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Fed Carrier Ship Size: **yes**

### Effects

- Fed Carrier Refund: **yes**

## Option 11 of 12: The Starship has served us well.

Button text key: `STH_megastructures.1.a`

### Shows if

The option is only shown if:

- **Any one of:**
  - **FROM:**
    - Ship size is **Exploratory Starship**
    - Ship size is **Exploratory Starship II**
    - Ship size is **Exploratory Starship III**
    - Ship size is **Exploratory Starship IV**
    - Ship size is **Exploratory Starship V**
    - Ship size is **Exploratory Starship VI**
    - Ship size is **Prototype Escort**

## Option 12 of 12: Cancel.

Button text key: `STH_megastructures.1.b`

## Triggered By (2)

Events that fire this event:

- [`STH_megastructures.30`](https://www.stnewhorizons.org/ai/events/STH_megastructures.30.md) - via its own effects (not a specific option)
- [`STH_megastructures.31`](https://www.stnewhorizons.org/ai/events/STH_megastructures.31.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [`STH_megastructures.30`](https://www.stnewhorizons.org/ai/events/STH_megastructures.30.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_megastructures.30`](https://www.stnewhorizons.org/ai/events/STH_megastructures.30.md)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.1.md) (`STH_megastructures.1`) <- **this event**
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.10.md) (`STH_megastructures.10`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.2.md) (`STH_megastructures.2`)
- depth 1: [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.3.md) (`STH_megastructures.3`)
- depth 1: [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.4.md) (`STH_megastructures.4`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.5.md) (`STH_megastructures.5`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.6.md) (`STH_megastructures.6`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.7.md) (`STH_megastructures.7`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.8.md) (`STH_megastructures.8`)
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.9.md) (`STH_megastructures.9`)
- depth 2: [`STH_megastructures.31`](https://www.stnewhorizons.org/ai/events/STH_megastructures.31.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
