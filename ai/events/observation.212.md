# Hostages Executed

- **Type:** Event
- **ID:** `observation.212`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.212](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.212)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Hostages Executed (text key `observation.212.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_alien_propaganda` ([image](https://www.stnewhorizons.org/pictures/alien_propaganda.webp))
- **Source file:** `observation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

In what can only be described as an obscene spectacle, our captured scientists on \[pre_ftl_planet.GetName\] were paraded in front of the cameras on live television as "alien horrors."

**Condition** (this text is used if):

- Is not a Machine Empire

## Description variant 2 of 2

In what can only be described as an obscene spectacle, our captured science units on \[pre_ftl_planet.GetName\] were paraded in front of the cameras on live television as "machine horrors from beyond the stars."

**Condition** (this text is used if):

- Is a Machine Empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Hostages Executed"** for 1800 days
- **Target "pre ftl country":**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **no**

## Options (1)

1. Deplorable!

## Option 1 of 1: Deplorable!

Button text key: `observation.212.a`

## Triggered By (1)

Events that fire this event:

- [Hostage Deal](https://www.stnewhorizons.org/ai/events/observation.211.md) (`observation.211`) - via option 3 "They are clearly not ready."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Hostage Deal](https://www.stnewhorizons.org/ai/events/observation.211.md) (`observation.211`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Hostage Deal](https://www.stnewhorizons.org/ai/events/observation.211.md) (`observation.211`)
- depth 1: [Hostages Executed](https://www.stnewhorizons.org/ai/events/observation.212.md) (`observation.212`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
