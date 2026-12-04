# Asset Reclamation

- **Type:** Event
- **ID:** `STH_megastructures.8`
- **Listed in:** [Events > STH_megastructures](https://www.stnewhorizons.org/ai/events/groups/sth-megastructures.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.8](https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_megastructures` (faction: generic, category: misc, 14 events)
- **Title:** Asset Reclamation (text key `STH_megastructures.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgDataNode` ([image](https://www.stnewhorizons.org/pictures/borgDataNode.webp))
- **Source file:** `STH_megastructure_events.txt`

## Description

Asset \[disbanded_ship.GetName\] no longer services the collective, begin automation and breakdown process, vessel will be broken down and it's resources will continue to serve the collective.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Has Recycle Megastructure 2: **yes**
- **FROM:**
  - Ship class is **Military Ship**
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Nor-Class Station**
    - Ship size is **Deep Space Station**
    - Ship size is **Omega-Cube**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"disbanded_ship"*
- Remember this as target *"disbanding_country"*

## Options (8)

1. Engage Reclamation Protocols.
2. Engage Reclamation Protocols.
3. Engage Reclamation Protocols.
4. Engage Reclamation Protocols.
5. Engage Reclamation Protocols.
6. Engage Reclamation Protocols.
7. Engage Reclamation Protocols.
8. Cancel.

## Option 1 of 8: Engage Reclamation Protocols.

Button text key: `STH_megastructures.7.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Probe**

### Effects

- Borg Probe Refund 2: **yes**

## Option 2 of 8: Engage Reclamation Protocols.

Button text key: `STH_megastructures.7.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Cone**

### Effects

- Borg Cone Refund 2: **yes**

## Option 3 of 8: Engage Reclamation Protocols.

Button text key: `STH_megastructures.7.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Pyramid**

### Effects

- Borg Pyramid Refund 2: **yes**

## Option 4 of 8: Engage Reclamation Protocols.

Button text key: `STH_megastructures.7.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Sphere**

### Effects

- Borg Sphere Refund 2: **yes**

## Option 5 of 8: Engage Reclamation Protocols.

Button text key: `STH_megastructures.7.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Diamond**

### Effects

- Borg Diamond Refund 2: **yes**

## Option 6 of 8: Engage Reclamation Protocols.

Button text key: `STH_megastructures.7.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Cube**

### Effects

- Borg Cube Refund 2: **yes**

## Option 7 of 8: Engage Reclamation Protocols.

Button text key: `STH_megastructures.7.a`

### Shows if

The option is only shown if:

- **FROM:**
  - Ship size is **Tactical Cube**

### Effects

- Borg Tactical Refund 2: **yes**

## Option 8 of 8: Cancel.

Button text key: `STH_megastructures.7.b`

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
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.6.md) (`STH_megastructures.6`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.7.md) (`STH_megastructures.7`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.8.md) (`STH_megastructures.8`) <- **this event**
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.9.md) (`STH_megastructures.9`)
- depth 2: [`STH_megastructures.31`](https://www.stnewhorizons.org/ai/events/STH_megastructures.31.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
