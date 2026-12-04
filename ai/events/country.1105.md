# Mass Extinction: Broken Planet

- **Type:** Event
- **ID:** `country.1105`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1105](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Mass Extinction: Broken Planet (text key `country.1105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `country_events_2.txt`

## Description

Our astronomers are confident that the asteroid belt in this system was once a habitable planet, torn asunder by unknown forces.

A Special Project has been issued to study one of the major asteroids in the belt.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"massex_1_found"* is set
  - Country flag *"massex_1_pending"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"massex_1_pending"*
- **If the following is true:**
  - **The source's source:**
    - **Any System Planet:**
      - Has Carrier Flag: Massex 1 Planet
    - Has Access Fleet: Root
- **Then do:**
  - Set country flag *"massex_1_found"*
  - Remove country flag *"massex_1_pending"*
  - **The source's source:**
    - **Random System Planet:**
      - **Where:**
        - Has Carrier Flag: Massex 1 Planet
      - Prevent Anomaly: **yes**

## Options (2)

1. It lies within foreign territory. Find another subject.
2. OK

## Option 1 of 2: It lies within foreign territory. Find another subject.

Button text key: `country.1100.owned`

### Shows if

The option is only shown if:

- **Not:** Country flag *"massex_1_found"* is set

### Effects

- ***Behind the scenes:***
  - Remove country flag *"massex_1_pending"*
  - Remove Point Of Interest: Massex Poi.1
  - **The source's source:**
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Massex 1 Planet
      - Remove planet flag *"massex_1_planet"*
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
        - Planet class is **Class D (Asteroid)**
      - **Distance:**
        - Source: Event Target:Capital Location
        - Use Bypasses: **no**
        - +1 Min Jumps
        - +8 Max Jumps
    - **Random System Planet:**
      - **Where:**
        - Planet class is **Class D (Asteroid)**
        - Has no owner
      - Set Carrier Flag: Massex 1 Planet
      - Prevent Anomaly: **yes**
      - **The root scope:**
        - **Create a point of interest:**
          - Id: Massex Poi.1
          - Name: Broken Planet
          - Desc: An asteroid belt orbits a star as the only witness to some great cataclysm.
          - Event Chain: Mass Extinction Chain
          - Location: Prev

## Option 2 of 2: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- Country flag *"massex_1_found"* is set

### Effects

- **The source's source:**
  - **Random System Planet:**
    - **Where:**
      - Has Carrier Flag: Massex 1 Planet
    - **The root scope:**
      - **Enable special project:**
        - Name: Analysis: Broken
        - Location: Prev
        - Owner: Root
      - ***Behind the scenes:***
        - Remove Point Of Interest: Massex Poi.1

## Triggered By (1)

Events that fire this event:

- [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md)
- depth 1: [Mass Extinction: Broken Planet](https://www.stnewhorizons.org/ai/events/country.1105.md) (`country.1105`) <- **this event**
- depth 1: [Mass Extinction: Burned Planet](https://www.stnewhorizons.org/ai/events/country.1110.md) (`country.1110`)
- depth 1: [Mass Extinction: Desolate Planet](https://www.stnewhorizons.org/ai/events/country.1115.md) (`country.1115`)
- depth 1: [Mass Extinction: Noxious Planet](https://www.stnewhorizons.org/ai/events/country.1120.md) (`country.1120`)
- depth 1: [Mass Extinction: Chilly Planet](https://www.stnewhorizons.org/ai/events/country.1125.md) (`country.1125`)

## Flags set by this event

`massex_1_found`, `massex_1_pending`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
