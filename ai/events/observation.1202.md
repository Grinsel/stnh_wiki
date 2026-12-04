# \[pre_ftl_planet.GetName\]: Implants Removed

- **Type:** Event
- **ID:** `observation.1202`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1202](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1202)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Implants Removed (text key `observation.1202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_cybernetics` ([image](https://www.stnewhorizons.org/pictures/cybernetics.webp))
- **Source file:** `observation_events.txt`

## Description

Abduction teams from our Observation Post above \[pre_ftl_planet.GetName\] have worked in concert with the crew of the \[Root.GetName\] to quickly gather the \[pre_ftl_country.GetSpeciesName\] test subjects with the faulty brain implants.

The Observation Post's surgical staff replaced the implants with functional versions, and the subjects have been returned to the \[pre_ftl_planet.GetPlanetHabitat\]'s surface. As an added bonus, Science Officer \[Root.GetLeaderName\] managed to extract a wealth of data from the removed implants, despite their defects.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Remember this as target *"pre_ftl_planet"*
  - **The owner:**
    - Remember this as target *"pre_ftl_country"*
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
  - **The capital planet -> Observation Outpost:**
    - Set Event Locked: **no**

## Options (1)

1. At least something good came of this.

## Option 1 of 1: At least something good came of this.

Button text key: `observation.1202.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
