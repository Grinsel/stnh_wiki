# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1006`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1006](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1006)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Unable to halt the matter substitution process that was slowly converting the \[Root.Fleet.GetName\] into a primitive city environment, the ship was destroyed with all hands after the antimatter containment seals were converted into a pair of palm trees.

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_galactic_features.1006.a`

### Effects

- ***Behind the scenes:***
  - **Create Ambient Object:**
    - Type: Explosion Particle Object
    - Location: Root
    - +10 Duration
    - Use 3d Location: **yes**
    - **Entity Offset:**
      - `min = 0`
      - `max = 0`
    - **Entity Offset Angle:**
      - `min = 0`
      - `max = 0`
    - **Entity Offset Height:**
      - `min = 0`
      - `max = 0`
    - Entity Scale To Size: **yes**
    - +100 Scale

## After Effects

Executed after the player has picked an option (whichever it is):

- **Random Megastructure:**
  - **Where:**
    - Megastructure flag *"STH_darsay_array_ruined"* is set
  - **The root scope -> The owner:**
    - **Enable special project:**
      - Name: Repair the D'Arsay Array
      - Owner: Root.Owner
      - Location: Event Target:Darsay Array Asteroid
    - **Enable special project:**
      - Name: Dismantle the D'Arsay Array
      - Owner: Root
      - Location: Event Target:Darsay Array Asteroid
- Destroy Ship: This

## Triggered By (1)

Events that fire this event:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1003.md) (`STH_galactic_features.1003`) - via option 1 "Try to find a solution."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1003.md) (`STH_galactic_features.1003`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1003.md) (`STH_galactic_features.1003`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1004.md) (`STH_galactic_features.1004`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1005.md) (`STH_galactic_features.1005`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1006.md) (`STH_galactic_features.1006`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
