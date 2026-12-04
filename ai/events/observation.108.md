# Situation Calms on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.108`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.108](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Situation Calms on \[pre_ftl_planet.GetName\] (text key `observation.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `observation_events.txt`

## Description

The situation on \[pre_ftl_planet.GetName\] seems to have settled down a bit since the successful extraction of our rogue scientist. Without \[missing_scientist.GetHimHer\] to interpret the data, the technical schematics \[missing_scientist.GetHeShe\] brought with \[missing_scientist.GetHimHer\] are of no use to the people of \[pre_ftl_planet.GetName\]. The \[GetPreFTLLowerPlural\] are gradually reverting to their old ways.

## Trigger Conditions

The event can only fire if:

- **Target "pre ftl planet":**
  - Has Carrier Flag: Extraction Regression
  - **The owner:**
    - Is Regular Pre Ftl: **yes**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Country flag *"missing_scientist_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet":**
  - Remove planet flag *"extraction_regression"*
- **Target "pre ftl country":**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
  - **Randomly choose one of:**
    - **50:**
      - **Set Pre Ftl Age Effect:**
        - PRE FTL AGE: Steam Age
      - Set country flag *"new_steam_age"* (360 days)
    - **50:**
      - **Set Pre Ftl Age Effect:**
        - PRE FTL AGE: Renaissance Age
      - Set country flag *"new_renaissance_age"* (360 days)
- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **no**

## Options (1)

1. Some good news at last.

## Option 1 of 1: Some good news at last.

Button text key: `observation.108.a`

**Tooltip:** *\[pre_ftl_country.GetName\]: Regresses to the \[pre_ftl_country.GetNewAge\].* (key `regress_to_age_tt`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - Remove country flag *"new_steam_age"*
    - Remove country flag *"new_renaissance_age"*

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
- depth 6: [Situation Calms on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.108.md) (`observation.108`) <- **this event**

## Flags set by this event

`new_renaissance_age`, `new_steam_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
