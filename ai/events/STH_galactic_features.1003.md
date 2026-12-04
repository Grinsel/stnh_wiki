# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1003`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1003](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1003)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The efforts to understand the workings of the D'Arsay Array have halted after the \[Root.Fleet.GetName\] began to experience a series of strange phenomena.

Several components throughout the vessel have been replaced with primitive objects and tools, with the changes to the ship appearing to be increasing in frequency.

Evidence suggests the array itself is responsible.

## Options (2)

1. Try to find a solution.
2. Destroy the array.

## Option 1 of 2: Try to find a solution.

Button text key: `STH_galactic_features.1003.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 10`
        - **The owner:**
          - Country flag *"darsay_array_restoration_fail_once"* is set
      - Trigger event [STH_galactic_features.1005](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1005.md)
    - **50:**
      - Trigger event [STH_galactic_features.1006](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1006.md)

### Triggers events

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1005.md) (`STH_galactic_features.1005`)
- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1006.md) (`STH_galactic_features.1006`)

## Option 2 of 2: Destroy the array.

Button text key: `STH_galactic_features.1003.b`

### Effects

- Trigger event [STH_galactic_features.1004](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1004.md)

### Triggers events

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1004.md) (`STH_galactic_features.1004`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"darsay_array_restoration_fail_once"*

## Triggers (3)

Events this event fires:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1004.md) (`STH_galactic_features.1004`) - from option 2
- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1005.md) (`STH_galactic_features.1005`) - from option 1
- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1006.md) (`STH_galactic_features.1006`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1003.md) (`STH_galactic_features.1003`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1003.md) (`STH_galactic_features.1003`) <- **this event**
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1004.md) (`STH_galactic_features.1004`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1005.md) (`STH_galactic_features.1005`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1006.md) (`STH_galactic_features.1006`)

## Flags set by this event

`darsay_array_restoration_fail_once`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
