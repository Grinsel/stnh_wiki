# Religious Conflicts on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.107`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.107](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.107)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Religious Conflicts on \[pre_ftl_planet.GetName\] (text key `observation.107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_city_ruins` ([image](https://www.stnewhorizons.org/pictures/city_ruins.webp))
- **Source file:** `observation_events.txt`

## Description

Following the successful extraction of our rogue scientist, \[pre_ftl_planet.GetName\] has descended into war. The empire \[missing_scientist.GetHeShe\] built has fragmented into several quarreling factions, each with their own interpretation of \[missing_scientist.GetHisHer\] religious dogma.

Fighting has been particularly fierce due to the destructive weaponry the natives are now using. Several radiological 'dirty bombs' have so far been detonated by the opposing factions, and it looks like the conflict is only getting started.

## Trigger Conditions

The event can only fire if:

- **Target "pre ftl planet":**
  - Has Carrier Flag: Extraction Civil War
  - **The owner:**
    - Is Regular Pre Ftl: **yes**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Country flag *"missing_scientist_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet":**
  - Remove planet flag *"extraction_civil_war"*
- **Target "pre ftl country":**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **no**

## Options (1)

1. This will not end well...

## Option 1 of 1: This will not end well...

Button text key: `observation.107.a`

### Effects

- **Target "pre ftl country":**
  - Shift Ethic: Fanatic Spiritualist
- ***Behind the scenes:***
  - **Target "pre ftl planet":**
    - **Randomly choose one of:**
      - **33:**
        - **Carrier Event:**
          - Id: Observation.1401
          - `days = 360`
          - +360
        - **Modifier:**
          - `factor = 0.5`
          - **The owner:**
            - Is not Militarist
      - **33:**
        - **Carrier Event:**
          - Id: Observation.1403
          - `days = 360`
          - +360
        - **Modifier:**
          - `factor = 0.5`
          - **The owner:**
            - Is not Militarist
      - **33:**
        - **Carrier Event:**
          - Id: Observation.1405
          - `days = 360`
          - +360

## Triggered By (1)

Events that fire this event:

- [Successful Extraction](https://www.stnewhorizons.org/ai/events/observation.106.md) (`observation.106`) - via option 1 "At least one problem has been dealt with."

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.110.md) (`observation.110`)
- depth 4: [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.109.md) (`observation.109`)
- depth 5: [Successful Extraction](https://www.stnewhorizons.org/ai/events/observation.106.md) (`observation.106`)
- depth 6: [Religious Conflicts on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.107.md) (`observation.107`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
