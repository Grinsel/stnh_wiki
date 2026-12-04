# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1014`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1014](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1014)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1014.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Unable to halt the matter substitution process that was slowly converting the \[Root.Fleet.GetName\] into a primitive city environment, the ship was destroyed with all hands after the antimatter containment seals were converted into a pair of palm trees.

As a last act of defence, the ship's shielding was arrayed in a manner that was able to focus the blast in the direction of the array itself, destroying it and the risk to other vessels.

Immediately prior to its destruction, the \[Root.Fleet.GetName\] detected a massive subspace transmission aimed deep into \[Root.Owner.GetName\] space...

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_galactic_features.1014.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Random Megastructure:**
  - **Where:**
    - Megastructure flag *"STH_darsay_array_ruined"* is set
  - **Create Ambient Object:**
    - Type: Explosion Particle Object
    - Location: This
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
  - Remove Megastructure: This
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
- **The owner:**
  - Trigger event [STH_galactic_features.1015](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1015.md) after 90 days (random delay up to 30 days)
- Destroy Ship: Root

## Triggered By (1)

Events that fire this event:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`) - via option 2 "Try to contain the phenomena."

## Triggers (1)

Events this event fires:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1015.md) (`STH_galactic_features.1015`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1012.md) (`STH_galactic_features.1012`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1013.md) (`STH_galactic_features.1013`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md) (`STH_galactic_features.1014`) <- **this event**
- depth 2: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1015.md) (`STH_galactic_features.1015`)
- depth 3: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1016.md) (`STH_galactic_features.1016`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
