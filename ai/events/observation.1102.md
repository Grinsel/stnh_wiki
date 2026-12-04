# \[pre_ftl_planet.GetName\]: Task Force Activities

- **Type:** Event
- **ID:** `observation.1102`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1102](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Task Force Activities (text key `observation.1102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_colony_settlement` ([image](https://www.stnewhorizons.org/pictures/colony_settlement.webp))
- **Source file:** `observation_events.txt`

## Description

Reconnaissance footage taken by our Observation Post above \[pre_ftl_planet.GetName\] has confirmed the construction of several new military bases and radar facilities on the \[pre_ftl_planet.GetPlanetHabitat\]'s surface, all under the control of the supranational anti-alien task force recently founded by the \[pre_ftl_country.GetSpeciesNamePlural\].

We are seeing an unprecedented level of cooperation between their nation states, and our abduction flights are now being routinely intercepted by atmospheric fighters belonging to this force. Despite our technological edge, their sheer numbers have enabled them to bring down several of our abduction shuttles!

## Options (1)

1. This will impair our aggressive observation activities.

## Option 1 of 1: This will impair our aggressive observation activities.

Button text key: `observation.1102.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "pre ftl country":**
          - Is Xenophobe OR Is Militarist
      - **Modifier:**
        - `factor = 0.1`
        - **Target "pre ftl planet.observation outpost":**
          - Is Cloaked: **yes**
      - Trigger event [observation.1103](https://www.stnewhorizons.org/ai/events/observation.1103.md) after 900 days (random delay up to 1800 days)
    - **33:**
      - Trigger event [observation.1105](https://www.stnewhorizons.org/ai/events/observation.1105.md) after 900 days (random delay up to 1800 days)
    - **33:**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "pre ftl country":**
          - Is Xenophile OR Is Pacifist
      - Trigger event [observation.1104](https://www.stnewhorizons.org/ai/events/observation.1104.md) after 900 days (random delay up to 1800 days)

### Triggers events

- [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`)
- [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`)
- [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`)

## Triggered By (1)

Events that fire this event:

- [\[pre_ftl_planet.GetName\]: Anti-Alien Task Force](https://www.stnewhorizons.org/ai/events/observation.1101.md) (`observation.1101`) - via option 1 "Disconcerting."

## Triggers (3)

Events this event fires:

- [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`) - from option 1
- [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`) - from option 1
- [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Anti-Alien Task Force](https://www.stnewhorizons.org/ai/events/observation.1101.md) (`observation.1101`)
- depth 2: [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`) <- **this event**
- depth 3: [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`)
- depth 3: [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`)
- depth 3: [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
