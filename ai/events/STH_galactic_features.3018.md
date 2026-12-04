# Another Star Explodes

- **Type:** Event
- **ID:** `STH_galactic_features.3018`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3018](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Another Star Explodes (text key `STH_galactic_features.3018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_star_explodes` ([image](https://www.stnewhorizons.org/pictures/star_explodes.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

We have received another report of a star exploding without warning, again this has come as a complete surprise with no warning or indication the star was going to go supernova. Scans show that all nuclear reactions in a star stopped, thereby causing its collapse, the only unusual reading from the system picked up the galactic phenomenon known colloquially as the Nexus passing through the region.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"veridian_system"* is set
  - **Every System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Change Pc: B-Type Anomaly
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

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Gain Unity -100, Influence -100

## Triggered By (1)

Events that fire this event:

- [Star Explodes Unexpectedly](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3017.md) (`STH_galactic_features.3017`) - via option 1 "This is a concern."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Distress Call from Observatory](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3047.md) (`STH_galactic_features.3047`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Distress Call from Observatory](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3047.md) (`STH_galactic_features.3047`)
- depth 1: [Star Explodes Unexpectedly](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3017.md) (`STH_galactic_features.3017`)
- depth 2: [Another Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3018.md) (`STH_galactic_features.3018`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
