# Vessel Retirement

- **Type:** Event
- **ID:** `STH_megastructures.4`
- **Listed in:** [Events > STH_megastructures](https://www.stnewhorizons.org/ai/events/groups/sth-megastructures.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.4](https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_megastructures` (faction: generic, category: misc, 14 events)
- **Title:** Vessel Retirement (text key `STH_megastructures.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starship_debris` ([image](https://www.stnewhorizons.org/pictures/starship_debris.webp))
- **Source file:** `STH_megastructure_events.txt`

## Description

The \[disbanded_ship.GetName\] has completed its service for the Empire, the vessel will be pulled apart and turned into resources to aid the Empire in it's future battles.

## Trigger Conditions

The event can only fire if:

- Klingon Graphical Culture: **yes**
- Has Recycle Megastructure 2: **yes**
- **FROM:**
  - Ship class is **Military Ship**
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Nor-Class Station**
    - Ship size is **Deep Space Station**
    - Ship size is **War Shuttle**
    - Ship size is **Attack Fighter**
    - Ship size is **Attack Fighter II**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"disbanded_ship"*
- Remember this as target *"disbanding_country"*

## Options (8)

1. An honourable end to the vessel.
2. An honourable end to the vessel.
3. An honourable end to the vessel.
4. An honourable end to the vessel.
5. An honourable end to the vessel.
6. An honourable end to the vessel.
7. An honourable end to the vessel.
8. Cancel.

## Option 1 of 8: An honourable end to the vessel.

Button text key: `STH_megastructures.3.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Kdf Gunboat Ship Size: **yes**

### Effects

- Kdf Gunboat Refund 2: **yes**

## Option 2 of 8: An honourable end to the vessel.

Button text key: `STH_megastructures.3.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Kdf Bop Ship Size: **yes**

### Effects

- Kdf Bop Refund 2: **yes**

## Option 3 of 8: An honourable end to the vessel.

Button text key: `STH_megastructures.3.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Kdf Raptor Ship Size: **yes**

### Effects

- Kdf Raptor Refund 2: **yes**

## Option 4 of 8: An honourable end to the vessel.

Button text key: `STH_megastructures.3.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Kdf Strike Ship Size: **yes**

### Effects

- Kdf Strike Refund 2: **yes**

## Option 5 of 8: An honourable end to the vessel.

Button text key: `STH_megastructures.3.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Kdf Raider Ship Size: **yes**

### Effects

- Kdf Raider Refund 2: **yes**

## Option 6 of 8: An honourable end to the vessel.

Button text key: `STH_megastructures.3.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Kdf Battlecruiser Ship Size: **yes**

### Effects

- Kdf Battlecruiser Refund 2: **yes**

## Option 7 of 8: An honourable end to the vessel.

Button text key: `STH_megastructures.3.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Kdf Warship Ship Size: **yes**

### Effects

- Kdf Warship Refund 2: **yes**

## Option 8 of 8: Cancel.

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
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.10.md) (`STH_megastructures.10`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.2.md) (`STH_megastructures.2`)
- depth 1: [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.3.md) (`STH_megastructures.3`)
- depth 1: [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.4.md) (`STH_megastructures.4`) <- **this event**
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.5.md) (`STH_megastructures.5`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.6.md) (`STH_megastructures.6`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.7.md) (`STH_megastructures.7`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.8.md) (`STH_megastructures.8`)
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.9.md) (`STH_megastructures.9`)
- depth 2: [`STH_megastructures.31`](https://www.stnewhorizons.org/ai/events/STH_megastructures.31.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
