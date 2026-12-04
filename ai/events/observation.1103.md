# \[pre_ftl_planet.GetName\]: Observation Post Lost

- **Type:** Event
- **ID:** `observation.1103`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1103](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Observation Post Lost (text key `observation.1103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `observation_events.txt`

## Description

Our Observation Post above \[pre_ftl_planet.GetName\] has been destroyed! The culprit was a large surface-to-space missile launched from a military base controlled by the \[pre_ftl_country.GetSpeciesName\] supranational task force.

We are still not certain how they managed to track the station, since extensive precautions had been taken to conceal its existence from the \[pre_ftl_country.GetSpeciesNamePlural\]. One theory is that the natives have managed to reverse-engineer technologies looted from our downed shuttles.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl country":**
  - Set variable *"TechProgressPercentage"* = 10

## Options (1)

1. This is outrageous!

## Option 1 of 1: This is outrageous!

Button text key: `observation.1103.a`

**Tooltip:** *\[pre_ftl_country.GetName\]: +\[pre_ftl_country.TechProgressPercentage\]% Technological Progression.* (key `tech_progress_gain_tt`)

### Effects

- **Target "pre ftl planet":**
  - **Observation Outpost:**
    - Dismantle: **yes**
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - +192 Add Situation Progress
      - Remove Situation Flag: Has Ongoing Observation Event Chain
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - Clear Variable: TechProgressPercentage

## Triggered By (2)

Events that fire this event:

- [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`) - via option 1 "This will impair our aggressive observation activities."
- [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`) - via option 2 "No, we should avoid antagonizing them further..."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Anti-Alien Task Force](https://www.stnewhorizons.org/ai/events/observation.1101.md) (`observation.1101`)
- depth 2: [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`)
- depth 3: [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`) <- **this event**
- depth 3: [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`)
- depth 3: [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
