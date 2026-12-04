# \[pre_ftl_planet.GetName\]: Successful Strike

- **Type:** Event
- **ID:** `observation.1106`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1106](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1106)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Successful Strike (text key `observation.1106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `observation_events.txt`

## Description

Our mission to destroy the main base of the \[pre_ftl_country.GetSpeciesName\] supranational task force was a complete success! The base was infiltrated by our strike team, and its defenders and their limited weapons proved no match for our skilled operatives.

After planting explosive charges deep within the bowels of the base, the strike team were exfiltrated by waiting shuttles. Nothing remains of this troublesome \[pre_ftl_country.GetSpeciesName\] task force now.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Remember this as target *"pre_ftl_planet"*
  - **The owner:**
    - Remember this as target *"pre_ftl_country"*

## Options (1)

1. Mission successful.

## Option 1 of 1: Mission successful.

Button text key: `observation.1106.a`

### Effects

- **Target "pre ftl planet":**
  - **Weighted Random Owned Pop Group:**
    - Kill Single Pop: **yes**
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
