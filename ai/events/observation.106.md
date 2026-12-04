# Successful Extraction

- **Type:** Event
- **ID:** `observation.106`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.106](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.106)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Successful Extraction (text key `observation.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `observation_events.txt`

## Description

We have successfully extracted the rogue scientist from \[pre_ftl_planet.GetName\]! Hundreds of \[owner.GetPreFTLLowerPlural\] were tragically gunned down when they launched suicidal attacks against our forces in a futile attempt to protect their 'god.'

Our legal system will now deal with the scientist, but the impact of these events on the \[pre_ftl_planet.GetPlanetHabitat\]'s civilization must be immense. They still possess some of our technology, and their deity has just been spirited away by invaders from the stars.

## Options (1)

1. At least one problem has been dealt with.

## Option 1 of 1: At least one problem has been dealt with.

Button text key: `observation.106.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Randomly choose one of:**
      - **33:**
        - **Target "pre ftl planet":**
          - Set Carrier Flag: Extraction Civil War
        - Trigger event [observation.107](https://www.stnewhorizons.org/ai/events/observation.107.md) after 900 days (random delay up to 1800 days)
        - **Modifier:**
          - `factor = 0`
          - **Target "pre ftl country":**
            - Has origin **Mechanist**
      - **33:**
        - **Target "pre ftl planet":**
          - Set Carrier Flag: Extraction Regression
        - Trigger event [observation.108](https://www.stnewhorizons.org/ai/events/observation.108.md) after 900 days (random delay up to 1800 days)
      - **33:**
        - **Target "pre ftl planet":**
          - Set Carrier Flag: Extraction Continued Development
        - Trigger event [observation.109](https://www.stnewhorizons.org/ai/events/observation.109.md) after 900 days (random delay up to 1800 days)

### Triggers events

- [Religious Conflicts on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.107.md) (`observation.107`)
- [Situation Calms on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.108.md) (`observation.108`)
- [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.109.md) (`observation.109`)

## Triggers (3)

Events this event fires:

- [Religious Conflicts on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.107.md) (`observation.107`) - from option 1
- [Situation Calms on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.108.md) (`observation.108`) - from option 1
- [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.109.md) (`observation.109`) - from option 1

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.110.md) (`observation.110`)
- depth 4: [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.109.md) (`observation.109`)
- depth 5: [Successful Extraction](https://www.stnewhorizons.org/ai/events/observation.106.md) (`observation.106`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
