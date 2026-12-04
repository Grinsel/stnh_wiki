# \[pre_ftl_planet.GetName\]: Task Force Disbanded

- **Type:** Event
- **ID:** `observation.1104`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1104](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Task Force Disbanded (text key `observation.1104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_galactic_senate` ([image](https://www.stnewhorizons.org/pictures/galactic_senate.webp))
- **Source file:** `observation_events.txt`

## Description

The supranational task force that the \[pre_ftl_country.GetSpeciesName\] nation states founded to thwart our operations on \[pre_ftl_planet.GetName\] has been disbanded! Though they somehow managed to achieve a few key victories against our shuttles and abduction teams, several of the organization's founding members decided to cut off funding and withdraw from the project.

Intelligence puts this unexpected turn of events down to infighting and diplomatic posturing between the \[pre_ftl_country.GetSpeciesName\] nation states.

## Options (1)

1. A welcome, if unexpected, development.

## Option 1 of 1: A welcome, if unexpected, development.

Button text key: `observation.1104.a`

### Effects

- **Target "pre ftl country":**
  - -10 Add Awareness
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**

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
- depth 3: [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`)
- depth 3: [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`) <- **this event**
- depth 3: [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
