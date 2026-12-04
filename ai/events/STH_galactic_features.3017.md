# Star Explodes Unexpectedly

- **Type:** Event
- **ID:** `STH_galactic_features.3017`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3017](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Star Explodes Unexpectedly (text key `STH_galactic_features.3017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_star_explodes` ([image](https://www.stnewhorizons.org/pictures/star_explodes.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

We are receiving word that \[exploding_star.GetName\] has exploded without warning, the star was considered to be a mainstream star with millions of years of life left within in it.

The shockwave produced by the star has destroyed all planets and objects within the system.

Our scientists are unable to explain what occured, but were able to pick up a small trilithium signiture.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"amargosa_destination"* is set
  - **Every System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Change Pc: B-Type Anomaly
    - Remember this as target *"exploding_star"*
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

1. This is a concern.

## Option 1 of 1: This is a concern.

Button text key: `STH_galactic_features.3017.a`

### Effects

- Gain Unity -250, Influence -500
- ***Behind the scenes:***
  - Trigger event [STH_galactic_features.3018](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3018.md) after 15 days (random delay up to 5 days)

### Triggers events

- [Another Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3018.md) (`STH_galactic_features.3018`)

## Triggered By (1)

Events that fire this event:

- [Distress Call from Observatory](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3047.md) (`STH_galactic_features.3047`) - via option 2 "Study the Nexus and leave the ships."

## Triggers (1)

Events this event fires:

- [Another Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3018.md) (`STH_galactic_features.3018`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Distress Call from Observatory](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3047.md) (`STH_galactic_features.3047`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Distress Call from Observatory](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3047.md) (`STH_galactic_features.3047`)
- depth 1: [Star Explodes Unexpectedly](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3017.md) (`STH_galactic_features.3017`) <- **this event**
- depth 2: [Another Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3018.md) (`STH_galactic_features.3018`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
