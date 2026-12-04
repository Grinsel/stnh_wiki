# Wanderlust: The Drones

- **Type:** Event
- **ID:** `country.1015`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1015](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: The Drones (text key `country.1015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `country_events_2.txt`

## Description

The Chair has vanished, inexplicably, yet again.

However, they did leave a number of drones behind, as promised. The drones are armed, and their weapons are powering up!

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"scientist_probed"* is set

## Options (1)

1. Battlestations!

## Option 1 of 1: Battlestations!

Button text key: `BATTLESTATIONS`

### Effects

- ***Behind the scenes:***
  - **Target "probe attack system":**
    - **Random System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Remember this as target *"unknown_probe_star"*
  - **Create a new country:**
    - Name: NAME Scrap Probes
    - Type: Faction
    - **Effect:**
      - Establish Communications No Message: Root
      - **Establish Contact:**
        - Who: Root
        - Location: Event Target:Probe Attack System
      - Set country flag *"scientist_aggressor_probes"*
      - Remember this as target *"unknown_probes"*
      - **Create a new fleet:**
        - Name: NAME Scrap Probes
        - **Effect:**
          - Transfer ownership to: The previous scope
          - Set fleet flag *"scientist_probe_fleet"*
          - **Create a new ship:**
            - Name: NAME Junk Probe Alpha
            - Design: NAME Ancient Combat Drone
          - **Create a new ship:**
            - Name: NAME Junk Probe Beta
            - Design: NAME Ancient Combat Drone
          - Set Location: Event Target:Unknown Probe Star
          - Set Fleet Stance: Aggressive
          - Set Aggro Range Measure From: Self
          - +999 Set Aggro Range
      - **Set Relation Flag:**
        - Who: Root
        - Flag: Scientist Probe Relation
      - **Set Faction Hostility:**
        - Become hostile towards yes

### Flags set

`scientist_aggressor_probes`, `scientist_probe_fleet`

## Triggered By (2)

Events that fire this event:

- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1011.md) (`country.1011`) - via option 1 "This conversation is over."
- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1012.md) (`country.1012`) - via option 1 "This conversation is over."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`)
- depth 1: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1010.md) (`country.1010`)
- depth 2: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1011.md) (`country.1011`)
- depth 2: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1012.md) (`country.1012`)
- depth 3: [Wanderlust: The Drones](https://www.stnewhorizons.org/ai/events/country.1015.md) (`country.1015`) <- **this event**

## Flags set by this event

`scientist_aggressor_probes`, `scientist_probe_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
