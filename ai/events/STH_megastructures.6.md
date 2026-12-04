# Starship Reclamation

- **Type:** Event
- **ID:** `STH_megastructures.6`
- **Listed in:** [Events > STH_megastructures](https://www.stnewhorizons.org/ai/events/groups/sth-megastructures.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.6](https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_megastructures` (faction: generic, category: misc, 14 events)
- **Title:** Starship Reclamation (text key `STH_megastructures.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starship_debris` ([image](https://www.stnewhorizons.org/pictures/starship_debris.webp))
- **Source file:** `STH_megastructure_events.txt`

## Description

The \[disbanded_ship.GetName\] has completed its service for the Empire, the vessel will be broken down and turned into resources that the Imperial Navy can use in the future.

## Trigger Conditions

The event can only fire if:

- Romulan Graphical Culture: **yes**
- Has Recycle Megastructure 2: **yes**
- **FROM:**
  - Ship class is **Military Ship**
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Nor-Class Station**
    - Ship size is **Deep Space Station**
    - Ship size is **Shuttle**
    - Ship size is **Shuttle II**
    - Ship size is **Attack Wing**
    - Ship size is **Attack Wing II**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"disbanded_ship"*
- Remember this as target *"disbanding_country"*

## Options (7)

1. Excellent.
2. Excellent.
3. Excellent.
4. Excellent.
5. Excellent.
6. Excellent.
7. Cancel.

## Option 1 of 7: Excellent.

Button text key: `STH_megastructures.5.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Rom Bop Ship Size: **yes**

### Effects

- Rom Bop Refund 2: **yes**

## Option 2 of 7: Excellent.

Button text key: `STH_megastructures.5.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Rom Interceptor Ship Size: **yes**

### Effects

- Rom Interceptor Refund 2: **yes**

## Option 3 of 7: Excellent.

Button text key: `STH_megastructures.5.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Rom Warbird Ship Size: **yes**

### Effects

- Rom Warbird Refund 2: **yes**

## Option 4 of 7: Excellent.

Button text key: `STH_megastructures.5.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Rom Starbird Ship Size: **yes**

### Effects

- Rom Starbird Refund 2: **yes**

## Option 5 of 7: Excellent.

Button text key: `STH_megastructures.5.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Rom Battleship Ship Size: **yes**

### Effects

- Rom Battleship Refund 2: **yes**

## Option 6 of 7: Excellent.

Button text key: `STH_megastructures.5.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Is Rom Shrike Ship Size: **yes**

### Effects

- Rom Shrike Refund 2: **yes**

## Option 7 of 7: Cancel.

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
- depth 1: [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.4.md) (`STH_megastructures.4`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.5.md) (`STH_megastructures.5`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.6.md) (`STH_megastructures.6`) <- **this event**
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.7.md) (`STH_megastructures.7`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.8.md) (`STH_megastructures.8`)
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.9.md) (`STH_megastructures.9`)
- depth 2: [`STH_megastructures.31`](https://www.stnewhorizons.org/ai/events/STH_megastructures.31.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
