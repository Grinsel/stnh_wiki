# Fire of the Furnace

- **Type:** Event
- **ID:** `anomaly.4035`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4035](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4035)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Fire of the Furnace (text key `anomaly.4035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_star_yellow` ([image](https://www.stnewhorizons.org/pictures/star_yellow.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Text key `anomaly.4035.desc` (this key has no text in the game's localisation files).

## Options (2)

1. This could prove fruitful.
2. We don't have time for this.

## Option 1 of 2: This could prove fruitful.

Button text key: `anomaly.4035.a`

### Effects

- **The owner:**
  - **Begin event chain:**
    - Event Chain: Star Power Chain
    - **Target:** root
- ***Behind the scenes:***
  - **The star system:**
    - Set star flag *"current_system"*
    - **Random System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Remember this as target *"anomaly_star"*
  - **Pick a random system:**
    - **Where:**
      - **Distance:**
        - Source: Event Target:Anomaly Star
        - Use Bypasses: **no**
        - +3 Min Jumps
        - +8 Max Jumps
      - **None of these:**
        - Star flag *"current_system"* is set
        - Star flag *"hostile_system"* is set
      - Is Pirate System: **no**
      - Has no owner
    - Remember this as target *"some_system_1"*
    - Set star flag *"some_system_1"*
  - **Pick a random system:**
    - **Where:**
      - **Distance:**
        - Source: Event Target:Anomaly Star
        - Use Bypasses: **no**
        - +2 Min Jumps
        - +7 Max Jumps
      - **None of these:**
        - Star flag *"current_system"* is set
        - Star flag *"hostile_system"* is set
        - Star flag *"some_system_1"* is set
      - Is Pirate System: **no**
      - Has no owner
    - Remember this as target *"some_system_2"*
    - Set star flag *"some_system_2"*
  - **Create a point of interest:**
    - Id: Anomaly.4035.Poi.1
    - Name: First Potential Star
    - Desc: One of the systems that could potentially hold the odd radiation star.
    - Event Chain: Star Power Chain
    - Location: Event Target:Some System 1
  - **Create a point of interest:**
    - Id: Anomaly.4035.Poi.2
    - Name: Second Potential Star
    - Desc: One of the systems that could potentially hold the odd radiation star.
    - Event Chain: Star Power Chain
    - Location: Event Target:Some System 2
  - **The star system:**
    - Remove star flag *"current_system"*

### Flags set

`current_system`, `some_system_1`, `some_system_2`

## Option 2 of 2: We don't have time for this.

Button text key: `NOTIME`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `star_power_chain`

- **Title:** none in the data
- **Counters:** `systems_visited_poi` (goal 2)
- **Picture:** `GFX_evt_star_yellow`
- **Source file:** `00_event_chains_3.txt`
- **Other events referring to it (2):** [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md), [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly.4038.md) (`anomaly.4038`)

## Flags set by this event

`current_system`, `some_system_1`, `some_system_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
