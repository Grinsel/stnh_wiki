# Mass Extinction: Desolate Planet

- **Type:** Event
- **ID:** `country.1115`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1115](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Mass Extinction: Desolate Planet (text key `country.1115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_underground_civilization` ([image](https://www.stnewhorizons.org/pictures/underground_civilization.webp))
- **Source file:** `country_events_2.txt`

## Description

A planet in this system still wears the fossilized traces of a past ecology on its sleeve. What could turn a thriving biosphere into a blasted wasteland?

A Special Project has been issued to trace the source of this disastrous transformation.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"massex_3_found"* is set
  - Country flag *"massex_3_pending"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"massex_3_pending"*
- **If the following is true:**
  - **The source's source:**
    - **Any System Planet:**
      - Has Carrier Flag: Massex 3 Planet
    - Has Access Fleet: Root
- **Then do:**
  - Set country flag *"massex_3_found"*
  - Remove country flag *"massex_3_pending"*
  - **The source's source:**
    - **Random System Planet:**
      - **Where:**
        - Has Carrier Flag: Massex 3 Planet
      - Prevent Anomaly: **yes**

## Options (2)

1. It lies within foreign territory. Find another subject.
2. OK

## Option 1 of 2: It lies within foreign territory. Find another subject.

Button text key: `country.1100.owned`

### Shows if

The option is only shown if:

- **Not:** Country flag *"massex_3_found"* is set

### Effects

- ***Behind the scenes:***
  - Remove country flag *"massex_3_pending"*
  - Remove Point Of Interest: Massex Poi.3
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Massex 3 Planet
    - Remove planet flag *"massex_3_planet"*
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
        - Planet class is **Class D (Geomorteus)**
      - **Distance:**
        - Source: Event Target:Capital Location
        - Use Bypasses: **no**
        - +1 Min Jumps
        - +8 Max Jumps
    - **Random System Planet:**
      - **Where:**
        - Planet class is **Class D (Geomorteus)**
        - Has no owner
      - Set Carrier Flag: Massex 3 Planet
      - Prevent Anomaly: **yes**
      - **The root scope:**
        - **Create a point of interest:**
          - Id: Massex Poi.3
          - Name: Desolate Planet
          - Desc: This planet is impressively barren, despite advantageous conditions for sustaining life.
          - Event Chain: Mass Extinction Chain
          - Location: Prev

## Option 2 of 2: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- Country flag *"massex_3_found"* is set

### Effects

- **The source's source:**
  - **Random System Planet:**
    - **Where:**
      - Has Carrier Flag: Massex 3 Planet
    - **The root scope:**
      - **Enable special project:**
        - Name: Analysis: Desolate
        - Location: Prev
        - Owner: Root
      - ***Behind the scenes:***
        - Remove Point Of Interest: Massex Poi.3

## Triggered By (1)

Events that fire this event:

- [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`country.1102`](https://www.stnewhorizons.org/ai/events/country.1102.md)
- depth 1: [Mass Extinction: Broken Planet](https://www.stnewhorizons.org/ai/events/country.1105.md) (`country.1105`)
- depth 1: [Mass Extinction: Burned Planet](https://www.stnewhorizons.org/ai/events/country.1110.md) (`country.1110`)
- depth 1: [Mass Extinction: Desolate Planet](https://www.stnewhorizons.org/ai/events/country.1115.md) (`country.1115`) <- **this event**
- depth 1: [Mass Extinction: Noxious Planet](https://www.stnewhorizons.org/ai/events/country.1120.md) (`country.1120`)
- depth 1: [Mass Extinction: Chilly Planet](https://www.stnewhorizons.org/ai/events/country.1125.md) (`country.1125`)

## Flags set by this event

`massex_3_found`, `massex_3_pending`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
