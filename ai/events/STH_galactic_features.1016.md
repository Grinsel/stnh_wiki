# D'Arsay Array

- **Type:** Event
- **ID:** `STH_galactic_features.1016`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1016](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Array (text key `STH_galactic_features.1016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darsayArray1` ([image](https://www.stnewhorizons.org/pictures/darsayArray1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

By removing firewalls in place to prevent the D'Arsay virus from spreading, our entire civilisation will be replaced with the D'Arsay culture.

## Options (2)

1. Remain the \[Root.GetName\].
2. Become the D'Arsay Restoration.

## Option 1 of 2: Remain the \[Root.GetName\].

Button text key: `STH_galactic_features.1016.a`

## Option 2 of 2: Become the D'Arsay Restoration.

Button text key: `STH_galactic_features.1016.b`

### Effects

- **Target "darsay restoration":**
  - Set Player: Root
- ***Behind the scenes:***
  - **Modify Species:**
    - Species: This
    - Gain trait: **D'Arsay Personality**
    - Lose trait: **Assimilated**
  - **The species:**
    - **Rename Species:**
      - Name List: Darsay Name
  - **For every owned planet:**
    - Transfer ownership to: Target "darsay restoration"
    - Transfer control to: Target "darsay restoration"
  - **Every Controlled Fleet:**
    - Transfer ownership to: Target "darsay restoration"
  - **If the following is true:**
    - Species class is **Cybernetic**
    - **Not:** Has trait **Assimilated**
  - **Then do:**
    - **Modify Species:**
      - Species: This
      - Gain trait: **Assimilated**

## Triggered By (1)

Events that fire this event:

- [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1015.md) (`STH_galactic_features.1015`) - via option 3 "Become the D'Arsay Restoration."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1011.md) (`STH_galactic_features.1011`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1012.md) (`STH_galactic_features.1012`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1013.md) (`STH_galactic_features.1013`)
- depth 1: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1014.md) (`STH_galactic_features.1014`)
- depth 2: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1015.md) (`STH_galactic_features.1015`)
- depth 3: [D'Arsay Array](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1016.md) (`STH_galactic_features.1016`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
