# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1005`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1005](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1005)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The crew of the \[Root.Fleet.GetName\] were able to halt the matter substitution process that was slowly converting the vessel into a primitive city environment.

It is now possible to commit the resources required to restore the array to operation.

The structure appears to be a cultural archive of the now extinct D'Arsay civilisation, carrying petaquads of data.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_galactic_features.1005.a`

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

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1003.md) (`STH_galactic_features.1003`) - via option 1 "Try to find a solution."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1003.md) (`STH_galactic_features.1003`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1003.md) (`STH_galactic_features.1003`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1004.md) (`STH_galactic_features.1004`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1005.md) (`STH_galactic_features.1005`) <- **this event**
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1006.md) (`STH_galactic_features.1006`)

## Flags set by this event

`darsay_array_researched`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
