# Special Project Completed

- **Type:** Event
- **ID:** `observation.1502`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1502](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1502)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `observation_events.txt`

## Description

The \[Root.GetName\] has finished its scientific mission to \[pre_ftl_planet.GetName\]. Sweeping in low over the ground at night, shuttles from the Science Ship used EMP pulses to disable the archaic combustion vehicles used by the \[GetPreFTLLowerPlural\]. Their occupants were then sedated and collected, while other away teams acquired samples by dissecting some of the local cattle.

Our mission appears to have gone largely unnoticed by the \[pre_ftl_planet.GetPlanetHabitat\]'s population, despite a few reports of "unexplained lights" and an incident where one of our shuttle crews deliberately used their thrusters to create circular patterns in a crop field. They have been reprimanded.

## Options (1)

1. A job well done.

## Option 1 of 1: A job well done.

Button text key: `observation.1502.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
- **FROMFROMFROM -> The owner:**
  - +5 Add Awareness
- ***Behind the scenes:***
  - **FROMFROMFROM -> The owner:**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
