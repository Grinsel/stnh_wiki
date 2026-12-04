# Asteroid Impacts \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.4`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.4](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Asteroid Impacts \[pre_ftl_planet.GetName\] (text key `observation.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_nuclear_explosion` ([image](https://www.stnewhorizons.org/pictures/nuclear_explosion.webp))
- **Source file:** `observation_events.txt`

## Description

As predicted, the asteroid heading for \[pre_ftl_planet.GetName\] has impacted the \[pre_ftl_planet.GetPlanetHabitat\]'s surface, causing irreparable damage to its ecosystem. The scientists in our Observation Post could only watch in silence as the majority of the \[GetPreFTLLower\] civilization they had been studying was snuffed out of existence far below.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet":**
  - Asteroid Impact Pre Ftl Effect: **yes**
  - Remove planet flag *"asteroid_sighted_planet"*
  - **The owner:**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
  - **Observation Outpost:**
    - Set Event Locked: **no**
- Remove country flag *"asteroid_sighted_pre_ftl_country"*

## Options (1)

1. A tragic fate, but it was not our place to interfere.

## Option 1 of 1: A tragic fate, but it was not our place to interfere.

Button text key: `observation.4.a`

**Tooltip:** *\[pre_ftl_country.GetName\]: Regresses to the Stone Age.* (key `observation.4.a.tt`)

## Triggered By (1)

Events that fire this event:

- [`observation.3`](https://www.stnewhorizons.org/ai/events/observation.3.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md)
- depth 1: [`observation.1`](https://www.stnewhorizons.org/ai/events/observation.1.md)
- depth 1: [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`)
- depth 2: [Asteroid Diverted](https://www.stnewhorizons.org/ai/events/observation.10.md) (`observation.10`)
- depth 2: [`observation.3`](https://www.stnewhorizons.org/ai/events/observation.3.md)
- depth 2: [Observation Post Destroyed](https://www.stnewhorizons.org/ai/events/observation.5.md) (`observation.5`)
- depth 3: [Asteroid Impacts \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.4.md) (`observation.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
