# Strange Reports from \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.103`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.103](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Strange Reports from \[pre_ftl_planet.GetName\] (text key `observation.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_medieval_alien_civilization` ([image](https://www.stnewhorizons.org/pictures/medieval_alien_civilization.webp))
- **Source file:** `observation_events.txt`

## Description

We are receiving strange reports from our observers above \[pre_ftl_planet.GetName\]. One of the native kingdoms has rallied under a mysterious religious figure, and we have seen evidence of them using advanced technology far beyond their current level of development. Could this be related to our missing scientist?

## Trigger Conditions

The event can only fire if:

- **Target "pre ftl planet":**
  - Has Carrier Flag: Missing Scientist Planet
  - **The owner:**
    - Is Regular Pre Ftl: **yes**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Country flag *"missing_scientist_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"observation_post_owner"*
- **Target "pre ftl planet":**
  - Remove planet flag *"missing_scientist_planet"*
- **Target "pre ftl country":**
  - Set country flag *"new_industrial_age"* (360 days)

## Options (1)

1. Curious.

## Option 1 of 1: Curious.

Button text key: `CURIOUS`

**Tooltip:** *\[pre_ftl_country.GetName\]: Advances to the \[pre_ftl_country.GetNewAge\].* (key `advance_to_age_tt`)

### Effects

- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act
- **Observation Breach Effect:**
  - RESOLUTION: Equal Standing Act
- ***Behind the scenes:***
  - **Target "pre ftl planet":**
    - Set Carrier Flag: Cult Reported
    - **The owner:**
      - Remove Pre Ftl Flags: **yes**
      - **Change government:**
        - **Civics:**
          - Civic: Increasing Urbanization
          - Civic: Atmospheric Pollution
      - **Set Pre Ftl Age Effect:**
        - PRE FTL AGE: Industrial Age
      - +30 Add Awareness
    - **Observation Outpost Owner:**
      - Trigger event [observation.104](https://www.stnewhorizons.org/ai/events/observation.104.md) after 900 days (random delay up to 1800 days)
  - **Target "pre ftl country":**
    - Remove country flag *"new_industrial_age"*

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`)

## Triggered By (1)

Events that fire this event:

- [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`) - via option 1 "Keep up the search."

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md)
- depth 1: [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`)
- depth 2: [Scientist Found Dead](https://www.stnewhorizons.org/ai/events/observation.102.md) (`observation.102`)
- depth 2: [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`) <- **this event**
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`)
- depth 4: [Rogue Scientist Consolidates Power](https://www.stnewhorizons.org/ai/events/observation.105.md) (`observation.105`)

## Flags set by this event

`new_industrial_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
