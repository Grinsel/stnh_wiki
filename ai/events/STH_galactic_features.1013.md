# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1013`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1013](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1013)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The \[Root.Fleet.GetName\] has been successful in halting the matter substitution process that was slowly converting the vessel into a primitive city environment.

It is now possible to commit the resources required to restore the array to operation.

The structure appears to be a cultural archive of the now extinct D'Arsay civilisation, carrying petaquads of data.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_galactic_features.1013.a`

### Effects

- ***Behind the scenes:***
  - **Random Megastructure:**
    - **Where:**
      - Megastructure flag *"STH_darsay_array_ruined"* is set
    - **The star system:**
      - Set star flag *"darsay_array_researched"*
- **The owner:**
  - Add Relic: Mask of Masaka

### Flags set

`darsay_array_researched`

## Triggered By (1)

Events that fire this event:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`) - via option 2 "Try to contain the phenomena."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1012.md) (`STH_galactic_features.1012`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1013.md) (`STH_galactic_features.1013`) <- **this event**
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md) (`STH_galactic_features.1014`)
- depth 2: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1015.md) (`STH_galactic_features.1015`)
- depth 3: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1016.md) (`STH_galactic_features.1016`)

## Flags set by this event

`darsay_array_researched`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
