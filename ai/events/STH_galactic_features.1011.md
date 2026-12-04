# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1011`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1011](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1011)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The efforts to understand the workings of the D'Arsay Array have halted after the \[Root.Fleet.GetName\] began to experience a series of strange phenomena.

Several components throughout the vessel have been replaced with primitive objects and tools, with the changes to the ship appearing to be increasing in frequency.

Evidence suggests the array itself is responsible. Worse, several drones appear to have their neural processing units repurposed entirely, adopting several alien personas.

**Condition** (this text is used if):

- **The owner:**
  - Is an Assimilator empire

## Description variant 2 of 3

The efforts to understand the workings of the D'Arsay Array have halted after the \[Root.Fleet.GetName\] began to experience a series of strange phenomena.

Several components throughout the vessel have been replaced with primitive objects and tools, with the changes to the ship appearing to be increasing in frequency.

Evidence suggests the array itself is responsible. Worse, several Automated Personnel Units appear to have their neural processing units repurposed entirely, adopting several alien personas.

**Condition** (this text is used if):

- **The owner:**
  - Species class is **Machine** OR Species class is **Machine**

## Description variant 3 of 3

The efforts to understand the workings of the D'Arsay Array have halted after the \[Root.Fleet.GetName\] began to experience a series of strange phenomena.

Several components throughout the vessel have been replaced with primitive objects and tools, with the changes to the ship appearing to be increasing in frequency.

Evidence suggests the array itself is responsible. Worse, several of the crew appear to have their neural processing units repurposed entirely, adopting several alien personas.

**Condition** (this text is used if):

- **The owner:**
  - **None of these:**
    - Species class is **Machine**
    - Species class is **Machine**
    - Is an Assimilator empire

## Options (2)

1. Purge the station and \[Root.Fleet.GetName\].
2. Try to contain the phenomena.

## Option 1 of 2: Purge the station and \[Root.Fleet.GetName\].

Button text key: `STH_galactic_features.1011.a`

### Effects

- Trigger event [STH_galactic_features.1012](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1012.md)

### Triggers events

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1012.md) (`STH_galactic_features.1012`)

## Option 2 of 2: Try to contain the phenomena.

Button text key: `STH_galactic_features.1011.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 10`
        - **The owner:**
          - Country flag *"darsay_array_restoration_fail_once"* is set
      - Trigger event [STH_galactic_features.1014](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md)
    - **50:**
      - Trigger event [STH_galactic_features.1013](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1013.md)

### Triggers events

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1013.md) (`STH_galactic_features.1013`)
- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md) (`STH_galactic_features.1014`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"darsay_array_restoration_fail_once"*

## Triggers (3)

Events this event fires:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1012.md) (`STH_galactic_features.1012`) - from option 1
- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1013.md) (`STH_galactic_features.1013`) - from option 2
- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md) (`STH_galactic_features.1014`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`) <- **this event**
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1012.md) (`STH_galactic_features.1012`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1013.md) (`STH_galactic_features.1013`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md) (`STH_galactic_features.1014`)
- depth 2: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1015.md) (`STH_galactic_features.1015`)
- depth 3: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1016.md) (`STH_galactic_features.1016`)

## Flags set by this event

`darsay_array_restoration_fail_once`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
