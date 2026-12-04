# Vessel Recycling Centre

- **Type:** Event
- **ID:** `STH_megastructures.10`
- **Listed in:** [Events > STH_megastructures](https://www.stnewhorizons.org/ai/events/groups/sth-megastructures.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.10](https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_megastructures` (faction: generic, category: misc, 14 events)
- **Title:** Vessel Recycling Centre (text key `STH_megastructures.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starship_debris` ([image](https://www.stnewhorizons.org/pictures/starship_debris.webp))
- **Source file:** `STH_megastructure_events.txt`

## Description

Our ship \[disbanded_ship.GetName\] has been marked for decommissioning and has arrived at our recycling station, our engineering teams will breakdown the ship and strip out and make any resources available for \[disbanding_country.GetName\] to re-use.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **no**
- Starfleet Graphical Culture: **no**
- Klingon Graphical Culture: **no**
- Romulan Graphical Culture: **no**
- Has Recycle Megastructure 2: **yes**
- **FROM:**
  - Ship class is **Military Ship**
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Nor-Class Station**
    - Ship size is **Deep Space Station**
    - Ship size is **Shuttle**
    - Ship size is **Attack Fighter**
    - Ship size is **Attack Fighter**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"disbanded_ship"*
- Remember this as target *"disbanding_country"*

## Options (9)

1. Begin the process.
2. Begin the process.
3. Begin the process.
4. Begin the process.
5. Begin the process.
6. Begin the process.
7. Begin the process.
8. Begin the process.
9. Cancel.

## Option 1 of 9: Begin the process.

Button text key: `STH_megastructures.9.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Patrol Frigate**

### Effects

- Gen Corvette Refund 2: **yes**

## Option 2 of 9: Begin the process.

Button text key: `STH_megastructures.9.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Destroyer**

### Effects

- Gen Saber Refund 2: **yes**

## Option 3 of 9: Begin the process.

Button text key: `STH_megastructures.9.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Cruiser**

### Effects

- Gen Sovereign Refund 2: **yes**

## Option 4 of 9: Begin the process.

Button text key: `STH_megastructures.9.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Battlecruiser**

### Effects

- Gen Steamrunner Refund 2: **yes**

## Option 5 of 9: Begin the process.

Button text key: `STH_megastructures.9.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Battleship**

### Effects

- Gen Adv Cruiser Refund 2: **yes**

## Option 6 of 9: Begin the process.

Button text key: `STH_megastructures.9.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Heavy Escort**

### Effects

- Gen Strike Refund Refund 2: **yes**

## Option 7 of 9: Begin the process.

Button text key: `STH_megastructures.9.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Assault Cruiser**

### Effects

- Gen Assault Cruiser Refund Refund 2: **yes**

## Option 8 of 9: Begin the process.

Button text key: `STH_megastructures.9.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Dreadnought**

### Effects

- Gen Super Refund Refund 2: **yes**

## Option 9 of 9: Cancel.

Button text key: `STH_megastructures.3.b`

## Triggered By (2)

Events that fire this event:

- [`STH_megastructures.30`](https://www.stnewhorizons.org/ai/events/STH_megastructures.30.md) - via its own effects (not a specific option)
- [`STH_megastructures.31`](https://www.stnewhorizons.org/ai/events/STH_megastructures.31.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [`STH_megastructures.30`](https://www.stnewhorizons.org/ai/events/STH_megastructures.30.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_megastructures.30`](https://www.stnewhorizons.org/ai/events/STH_megastructures.30.md)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.1.md) (`STH_megastructures.1`)
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.10.md) (`STH_megastructures.10`) <- **this event**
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
