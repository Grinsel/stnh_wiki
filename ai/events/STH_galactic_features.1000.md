# Unusual Asteroid

- **Type:** Event
- **ID:** `STH_galactic_features.1000`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1000](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Unusual Asteroid (text key `STH_galactic_features.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_doomsday_remnant` ([image](https://www.stnewhorizons.org/pictures/doomsdayRemnant.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

A routine periodic sensor sweep of \[Root.GetName\] space has indicated that the asteroid \[darsay_array_asteroid.GetName\] in the \[darsay_array_asteroid.GetStarName\] system may be more than just a collection of ice and rubble after a weak power signature was detected within the body.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 50
- Owned planets: more than 2
- Is player-controlled
- Is Borg Empire: **no**
- Is Infester: **no**
- **Any System:**
  - Is owned by The root scope
  - **Any System Planet:**
    - Planet class is **Class D (Asteroid)**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - **Any System Planet:**
      - Planet class is **Class D (Asteroid)**
    - **None of the following:**
      - **Any System Planet:**
        - Is the capital world
  - Remember this globally as target *"darsay_array_system"*
  - **Random System Planet:**
    - **Where:**
      - Planet class is **Class D (Asteroid)**
    - Remember this globally as target *"darsay_array_asteroid"*

## Options (1)

1. Dispatch a survey mission.

## Option 1 of 1: Dispatch a survey mission.

Button text key: `STH_galactic_features.1000.a`

### Effects

- **Enable special project:**
  - Name: Investigate \[darsay_array_asteroid.GetName\]
  - Owner: Root
  - Location: Event Target:Darsay Array Asteroid

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
