# Wanderlust: The Blinds

- **Type:** Event
- **ID:** `country.1047`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1047](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1047)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: The Blinds (text key `country.1047.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

A quick check confirms the Head's claims, and the \[Root.GetName\] has enjoyed a small but not insignificant boost to our collective body of physics research.

The Researcher has vanished once again, but this time their course had been divined before they were even out of the system.

If they are headed for this Window, then so are we.

Consult the Situation Log for details.

## Trigger Conditions

The event can only fire if:

- Country flag *"scientist_pirated"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"scientist_pirated"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 18`
  - `min = 350`
  - `max = 100000`
- **Begin event chain:**
  - Event Chain: Rogue Scientist 3 Chain
  - **Target:** root
- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"capital_location"*
  - **Pick a random system:**
    - **Where:**
      - **None of these:**
        - Star flag *"hostile_system"* is set
        - Star flag *"capital_system"* is set
        - Star flag *"current_scientist_1_system"* is set
        - Star flag *"current_scientist_2_system"* is set
        - Star flag *"current_scientist_3_system"* is set
        - Star flag *"scientist_system_1"* is set
        - Star flag *"scientist_system_2"* is set
        - Star flag *"scientist_system_3"* is set
        - Star flag *"scientist_system_4"* is set
        - Star class is **Black Hole**
        - space_owner exists
      - Is Pirate System: **no**
      - **Distance:**
        - Source: Event Target:Capital Location
        - Use Bypasses: **no**
        - +3 Min Jumps
        - +8 Max Jumps
    - Set star flag *"scientist_system_5"*
    - Remember this as target *"scientist_system_5"*
  - **The root scope:**
    - **Create a point of interest:**
      - Id: Scientist Poi.5
      - Name: The Window
      - Desc: It seems the Chair is about to reach their final destination.
      - Event Chain: Rogue Scientist 3 Chain
      - Location: Event Target:Scientist System 5

### Flags set

`scientist_system_5`

## Triggered By (1)

Events that fire this event:

- [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`) - via option 1 "Wait--"

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`)
- depth 5: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)
- depth 6: [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`)
- depth 7: [Wanderlust: The Blinds](https://www.stnewhorizons.org/ai/events/country.1047.md) (`country.1047`) <- **this event**

## Flags set by this event

`scientist_system_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
