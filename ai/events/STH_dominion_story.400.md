# Planetary Survey Mission

- **Type:** Event
- **ID:** `STH_dominion_story.400`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.400](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.400)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Planetary Survey Mission (text key `STH_dominion_story.400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `deep_space9_room` ([image](https://www.stnewhorizons.org/pictures/deep_space9_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The opening of the Bajoran Wormhole offers unique opportunities for scientific discovery, Our probes have discovered a planetoid with some interesting readings.

We have petitioned the Federation Science Council to comission a survey expedition to \[gamma_quadrant_survey_planet.GetName\] and I would like to lead this mission.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 2000`
      - Leader flag *"julianbashir"* is set OR Leader flag *"jadziadax"* is set OR Leader flag *"ezridax"* is set OR Leader flag *"rom"* is set
  - Remember this as target *"ds9_science_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Idran Moon OR Has Carrier Flag: Planet Chamra
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 2`
      - Has Carrier Flag: Planet Chamra
  - Set Carrier Flag: Gamma Quadrant Survey Planet
  - Remember this as target *"gamma_quadrant_survey_planet"*

## Options (2)

1. Authorise the Mission.
2. Reject the Mission.

## Option 1 of 2: Authorise the Mission.

Button text key: `STH_dominion_story.400.a`

### Effects

- **Enable special project:**
  - Name: Planetary Survey
  - Location: Event Target:Gamma Quadrant Survey Planet
- ***Behind the scenes:***
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: The Gamma Quadrant.
      - **The owner:**
        - Sth Dominion War Tension Window Open: **yes**
    - +7 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 2 of 2: Reject the Mission.

Button text key: `STH_dominion_story.400.b`

### Effects

- ***Behind the scenes:***
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: The Gamma Quadrant.
    - -15 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
