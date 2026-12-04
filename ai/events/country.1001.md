# Wanderlust: With Purpose

- **Type:** Event
- **ID:** `country.1001`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1001](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: With Purpose (text key `country.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

The whereabouts of the Head - now technically the former Head of Research - have yet to be ascertained. Certain details regarding the prototype Science Ship and the Head's private research have reached our ears, and while some aspects seem too fantastical to be true, it is clear that it is in the \[Root.GetName\]'s interest to find and recover the Chair as soon as possible.

The Situation Log has been updated.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Begin event chain:**
  - Event Chain: Rogue Scientist 1 Chain
  - **Target:** root
- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"capital_location"*
    - **The star system:**
      - Set star flag *"current_scientist_1_system"*
      - Set star flag *"capital_system"*
  - **Pick a random system:**
    - **Where:**
      - **None of these:**
        - Star flag *"hostile_system"* is set
        - Star flag *"capital_system"* is set
        - Star flag *"current_scientist_1_system"* is set
        - Star class is **Black Hole**
        - space_owner exists
      - Is Pirate System: **no**
      - **Distance:**
        - Source: Event Target:Capital Location
        - Use Bypasses: **no**
        - +1 Min Jumps
        - +5 Max Jumps
    - Set star flag *"scientist_system_1"*
    - Remember this as target *"scientist_system_1"*
  - **The root scope:**
    - **Create a point of interest:**
      - Id: Scientist Poi.1
      - Name: Last Known Location
      - Desc: The last known location of the Chair's Science Ship, outside of the \[Root.Capital.GetStarName\] system's borders.
      - Event Chain: Rogue Scientist 1 Chain
      - Location: Event Target:Scientist System 1
  - **Pick a random system:**
    - **Where:**
      - **None of these:**
        - Star flag *"hostile_system"* is set
        - Star flag *"capital_system"* is set
        - Star flag *"current_scientist_1_system"* is set
        - Star flag *"scientist_system_1"* is set
        - Star class is **Black Hole**
        - space_owner exists
      - Is Pirate System: **no**
      - **Distance:**
        - Source: Event Target:Capital Location
        - Use Bypasses: **no**
        - +1 Min Jumps
        - +5 Max Jumps
    - Set star flag *"scientist_system_2"*
    - Remember this as target *"scientist_system_2"*
  - **The root scope:**
    - **Create a point of interest:**
      - Id: Scientist Poi.2
      - Name: Last Stated Destination
      - Desc: The Chair's destination, as per their last message to \[Root.Capital.GetName\].
      - Event Chain: Rogue Scientist 1 Chain
      - Location: Event Target:Scientist System 2
  - **Pick a random system:**
    - **Where:**
      - **None of these:**
        - Star flag *"hostile_system"* is set
        - Star flag *"capital_system"* is set
        - Star flag *"current_scientist_1_system"* is set
        - Star flag *"scientist_system_1"* is set
        - Star flag *"scientist_system_2"* is set
        - Star class is **Black Hole**
        - space_owner exists
      - Is Pirate System: **no**
      - **Distance:**
        - Source: Event Target:Capital Location
        - Use Bypasses: **no**
        - +1 Min Jumps
        - +5 Max Jumps
    - Set star flag *"scientist_system_3"*
    - Remember this as target *"scientist_system_3"*
  - **The root scope:**
    - **Create a point of interest:**
      - Id: Scientist Poi.3
      - Name: Projected FTL Endpoint
      - Desc: As luck would have it, a long-distance sensor array on \[Root.Capital.GetName\] picked up faint energy signatures that may or may not have resulted from FTL travel. The trajectory does not match any known flight paths, making the Chair a likely suspect.
      - Event Chain: Rogue Scientist 1 Chain
      - Location: Event Target:Scientist System 3

## Options (1)

1. Very well.

## Option 1 of 1: Very well.

Button text key: `country.1001.a`

**Tooltip:** *Begins the Wanderlust: Rogue Scientist Event Chain* (key `country.1001.a.tooltip`)

## Triggered By (1)

Events that fire this event:

- [Wanderlust](https://www.stnewhorizons.org/ai/events/country.1000.md) (`country.1000`) - via option 1 "How odd."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.900`](https://www.stnewhorizons.org/ai/events/country.900.md)
- depth 1: [`country.901`](https://www.stnewhorizons.org/ai/events/country.901.md)
- depth 1: [`country.902`](https://www.stnewhorizons.org/ai/events/country.902.md)
- depth 2: [Wanderlust](https://www.stnewhorizons.org/ai/events/country.1000.md) (`country.1000`)
- depth 2: [Mass Extinction](https://www.stnewhorizons.org/ai/events/country.1100.md) (`country.1100`)
- depth 3: [Wanderlust: With Purpose](https://www.stnewhorizons.org/ai/events/country.1001.md) (`country.1001`) <- **this event**
- depth 3: [`country.1101`](https://www.stnewhorizons.org/ai/events/country.1101.md)

## Flags set by this event

`capital_system`, `current_scientist_1_system`, `scientist_system_1`, `scientist_system_2`, `scientist_system_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
