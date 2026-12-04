# Star Explodes

- **Type:** Event
- **ID:** `STH_galactic_features.3025`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3025](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Star Explodes (text key `STH_galactic_features.3025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nexus_awaits` ([image](https://www.stnewhorizons.org/pictures/nexus_awaits.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

With little time to react to the events at the observatory the mysterious torpedo strikes the \[amargosa_destination_sun.GetName\] Sun and suddenly all nuclear reactions within the star stopped, causing the star to explode and sending out a level 12 shockwave easily capable of destroying everything within the star system.

The crew has no choice but to retreat and regroup.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"amargosa_destination"* is set
  - **Every System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Change Pc: B-Type Anomaly
    - Remember this as target *"amargosa_destination_sun"*
  - **Every System Planet:**
    - **Where:**
      - Is a colony
    - Remove All Buildings: **yes**
    - **Every Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **Randomly choose one of:**
      - **33:**
        - Change Pc: Broken Planet
      - **33:**
        - Change Pc: Shattered Planet
      - **33:**
        - Change Pc: Shattered Planet
  - **Every System Planet:**
    - **Where:**
      - Is not a colony
      - Is Star: **no**
    - **Randomly choose one of:**
      - **33:**
        - Change Pc: Broken Planet
      - **33:**
        - Change Pc: Shattered Planet
      - **33:**
        - Change Pc: Shattered Planet
  - **Every Ship In System:**
    - **Where:**
      - **Any one of:**
        - Ship class is **Observation Post**
        - Ship class is **Mining Station**
        - Ship class is **Research Station**
        - Ship class is **Starbase**
        - Ship class is **Military Station**
        - Ship class is **Science Ship**
    - Destroy Ship: THIS

## Options (1)

1. Head to Stellar Cartography.

## Option 1 of 1: Head to Stellar Cartography.

Button text key: `STH_galactic_features.3025.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_galactic_features.3026](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) after 1 days

### Triggers events

- [An Appointment with Eternity](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) (`STH_galactic_features.3026`)

## Triggered By (1)

Events that fire this event:

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`) - via option 1 "Attempt to Stop him.", option 2 "Evacuate."

## Triggers (1)

Events this event fires:

- [An Appointment with Eternity](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) (`STH_galactic_features.3026`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`)
- depth 2: [The Doctor Escapes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) (`STH_galactic_features.3022`)
- depth 2: [Crew Member Wounded](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) (`STH_galactic_features.3023`)
- depth 2: [\[amargosa_ship_leader.GetName\] Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) (`STH_galactic_features.3024`)
- depth 2: [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`) <- **this event**
- depth 3: [An Appointment with Eternity](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) (`STH_galactic_features.3026`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
