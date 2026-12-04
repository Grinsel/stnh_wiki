# \[pre_ftl_planet.GetName\]: Surgical Strike

- **Type:** Event
- **ID:** `observation.1105`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1105](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Surgical Strike (text key `observation.1105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_hangar_bay` ([image](https://www.stnewhorizons.org/pictures/hangar_bay.webp))
- **Source file:** `observation_events.txt`

## Description

The staff of our Observation Post orbiting \[pre_ftl_planet.GetName\] has requested help in dealing with the anti-alien task force founded by the \[pre_ftl_country.GetSpeciesNamePlural\] in response to our aggressive observation efforts. Though archaic by our standards, this organization has developed a knack for disrupting our abduction operations.

Their main base has been identified on the \[pre_ftl_planet.GetPlanetHabitat\]'s surface, deep inside \[pre_ftl_planet.GetAMountainFeature\]. Orbital bombardment will be ineffective, but a swift raid by a heavily armed strike team should be able to take the base by surprise. Its destruction will surely spell the end of this irksome \[pre_ftl_country.GetSpeciesName\] task force.

## Options (2)

1. Make it happen.
2. No, we should avoid antagonizing them further...

## Option 1 of 2: Make it happen.

Button text key: `observation.1105.a`

### Effects

- **Target "pre ftl planet":**
  - **Enable special project:**
    - Name: Destroy Native Defense Force
    - Location: This
    - Owner: Root

## Option 2 of 2: No, we should avoid antagonizing them further...

Button text key: `observation.1105.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "pre ftl country":**
          - Is Xenophobe OR Is Militarist
      - **Modifier:**
        - `factor = 0`
        - **Target "pre ftl planet.observation outpost":**
          - Is Cloaked: **yes**
      - Trigger event [observation.1103](https://www.stnewhorizons.org/ai/events/observation.1103.md) after 900 days (random delay up to 1800 days)
    - **50:**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "pre ftl country":**
          - Is Xenophile OR Is Pacifist
      - Trigger event [observation.1104](https://www.stnewhorizons.org/ai/events/observation.1104.md) after 900 days (random delay up to 1800 days)

### Triggers events

- [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`)
- [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`)

## Triggered By (1)

Events that fire this event:

- [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`) - via option 1 "This will impair our aggressive observation activities."

## Triggers (2)

Events this event fires:

- [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`) - from option 2
- [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1100`](https://www.stnewhorizons.org/ai/events/observation.1100.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Anti-Alien Task Force](https://www.stnewhorizons.org/ai/events/observation.1101.md) (`observation.1101`)
- depth 2: [\[pre_ftl_planet.GetName\]: Task Force Activities](https://www.stnewhorizons.org/ai/events/observation.1102.md) (`observation.1102`)
- depth 3: [\[pre_ftl_planet.GetName\]: Observation Post Lost](https://www.stnewhorizons.org/ai/events/observation.1103.md) (`observation.1103`)
- depth 3: [\[pre_ftl_planet.GetName\]: Task Force Disbanded](https://www.stnewhorizons.org/ai/events/observation.1104.md) (`observation.1104`)
- depth 3: [\[pre_ftl_planet.GetName\]: Surgical Strike](https://www.stnewhorizons.org/ai/events/observation.1105.md) (`observation.1105`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
