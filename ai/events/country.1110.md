# Mass Extinction: Burned Planet

- **Type:** Event
- **ID:** `country.1110`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1110](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Mass Extinction: Burned Planet (text key `country.1110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

One of the planets orbiting this star bears the still-open wounds of some past calamity. Its surface is a roiling sea of half-melted minerals boiling into a superheated atmosphere, but \[Root.GetSpeciesAdj\] astronomers claim that it may once have supported life.

A Special Project has been issued to study the molten planet.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"massex_2_found"* is set
  - Country flag *"massex_2_pending"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"massex_2_pending"*
- **If the following is true:**
  - **The source's source:**
    - **Any System Planet:**
      - Has Carrier Flag: Massex 2 Planet
    - Has Access Fleet: Root
- **Then do:**
  - Set country flag *"massex_2_found"*
  - Remove country flag *"massex_2_pending"*
  - **The source's source:**
    - **Random System Planet:**
      - **Where:**
        - Has Carrier Flag: Massex 2 Planet
      - Prevent Anomaly: **yes**

## Options (2)

1. It lies within foreign territory. Find another subject.
2. OK

## Option 1 of 2: It lies within foreign territory. Find another subject.

Button text key: `country.1100.owned`

### Shows if

The option is only shown if:

- **Not:** Country flag *"massex_2_found"* is set

### Effects

- ***Behind the scenes:***
  - Remove country flag *"massex_2_pending"*
  - Remove Point Of Interest: Massex Poi.2
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Massex 2 Planet
    - Remove planet flag *"massex_2_planet"*
  - **The capital planet:**
    - Remember this as target *"capital_location"*
  - **Pick a random system:**
    - **Where:**
      - **None of these:**
        - space_owner exists
        - Star flag *"hostile_system"* is set
        - Star class is **Black Hole**
        - **Any System Planet:**
          - Has Carrier Flag: Massex 1 Planet
          - Has Carrier Flag: Massex 2 Planet
          - Has Carrier Flag: Massex 3 Planet
          - Has Carrier Flag: Massex 4 Planet
          - Has Carrier Flag: Massex 5 Planet
      - Is Pirate System: **no**
      - **Any System Planet:**
        - Planet class is **Class A (Geoactive)**
      - **Distance:**
        - Source: Event Target:Capital Location
        - Use Bypasses: **no**
        - +1 Min Jumps
        - +8 Max Jumps
    - **Random System Planet:**
      - **Where:**
        - Planet class is **Class A (Geoactive)**
        - Has no owner
      - Set Carrier Flag: Massex 2 Planet
      - Prevent Anomaly: **yes**
      - **The root scope:**
        - **Create a point of interest:**
          - Id: Massex Poi.2
          - Name: Burned Planet
          - Desc: This planet wallows in its own infernal crucible.
          - Event Chain: Mass Extinction Chain
          - Location: Prev

## Option 2 of 2: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- Country flag *"massex_2_found"* is set

### Effects

- **The source's source:**
  - **Random System Planet:**
    - **Where:**
      - Has Carrier Flag: Massex 2 Planet
    - **The root scope:**
      - **Enable special project:**
        - Name: Analysis: Burned
        - Location: Prev
        - Owner: Root
      - ***Behind the scenes:***
        - Remove Point Of Interest: Massex Poi.2

## Triggered By (1)

Events that fire this event:

- [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md)
- depth 1: [Mass Extinction: Broken Planet](https://www.stnewhorizons.org/ai/events/country.1105.md) (`country.1105`)
- depth 1: [Mass Extinction: Burned Planet](https://www.stnewhorizons.org/ai/events/country.1110.md) (`country.1110`) <- **this event**
- depth 1: [Mass Extinction: Desolate Planet](https://www.stnewhorizons.org/ai/events/country.1115.md) (`country.1115`)
- depth 1: [Mass Extinction: Noxious Planet](https://www.stnewhorizons.org/ai/events/country.1120.md) (`country.1120`)
- depth 1: [Mass Extinction: Chilly Planet](https://www.stnewhorizons.org/ai/events/country.1125.md) (`country.1125`)

## Flags set by this event

`massex_2_found`, `massex_2_pending`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
