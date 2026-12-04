# Year of Hell

- **Type:** Event
- **ID:** `sth_krenim_flavour.1`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.1](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** Year of Hell (text key `sth_krenim_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_year_of_hell_1` ([image](https://www.stnewhorizons.org/pictures/year_of_hell_1.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

We discovered a log buoy protected by temporal shields. Unfortunately, we found out after deactivating the shields that the data was too damaged. Maybe we can adjust the scanners to find any more buoys.

## Trigger Conditions

The event can only fire if:

- Country flag *"temporal_defense_agency"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Closest System:**
  - **Where:**
    - **None of these:**
      - Star flag *"hostile_system"* is set
      - Is the same as The root scope -> The star system
      - Is Pirate System: **yes**
      - **Any System Planet:**
        - Is a colony
    - Has Access Fleet: Root.Owner
  - +1 Min Steps
  - +8 Max Steps
  - Set star flag *"temporal_probe_system_1"*
- **Closest System:**
  - **Where:**
    - **None of these:**
      - Star flag *"temporal_probe_system_1"* is set
      - Star flag *"hostile_system"* is set
      - Is the same as The root scope -> The star system
      - Is Pirate System: **yes**
      - **Any System Planet:**
        - Is a colony
    - Has Access Fleet: Root.Owner
  - +2 Min Steps
  - +9 Max Steps
  - Set star flag *"temporal_probe_system_2"*
- **Closest System:**
  - **Where:**
    - **None of these:**
      - Star flag *"temporal_probe_system_1"* is set
      - Star flag *"temporal_probe_system_2"* is set
      - Is the same as The root scope -> The star system
      - Star flag *"hostile_system"* is set
      - Is Pirate System: **yes**
      - **Any System Planet:**
        - Is a colony
    - Has Access Fleet: Root.Owner
  - +3 Min Steps
  - +10 Max Steps
  - Set star flag *"temporal_probe_system_3"*
- **Closest System:**
  - **Where:**
    - **None of these:**
      - Star flag *"temporal_probe_system_1"* is set
      - Star flag *"temporal_probe_system_2"* is set
      - Star flag *"temporal_probe_system_3"* is set
      - Is the same as The root scope -> The star system
      - Star flag *"hostile_system"* is set
      - Is Pirate System: **yes**
      - **Any System Planet:**
        - Is a colony
    - Has Access Fleet: Root.Owner
  - +4 Min Steps
  - +11 Max Steps
  - Set star flag *"temporal_probe_system_4"*
- **Closest System:**
  - **Where:**
    - **None of these:**
      - Star flag *"temporal_probe_system_1"* is set
      - Star flag *"temporal_probe_system_2"* is set
      - Star flag *"temporal_probe_system_3"* is set
      - Star flag *"temporal_probe_system_4"* is set
      - Is the same as The root scope -> The star system
      - Star flag *"hostile_system"* is set
      - Is Pirate System: **yes**
      - **Any System Planet:**
        - Is a colony
    - Has Access Fleet: Root.Owner
  - +5 Min Steps
  - +12 Max Steps
  - Set star flag *"temporal_probe_system_5"*

## Options (2)

1. That does not interest us.
2. Scan for Chroniton signatures.

## Option 1 of 2: That does not interest us.

Button text key: `sth_krenim_flavour.1.a`

**Tooltip:** *This is not in our interest.* (key `sth_krenim_flavour.1.a.tooltip`)

## Option 2 of 2: Scan for Chroniton signatures.

Button text key: `sth_krenim_flavour.1.b`

### Shows if

The option is only shown if:

- **Any System:**
  - Star flag *"temporal_probe_system_1"* is set
- **Any System:**
  - Star flag *"temporal_probe_system_2"* is set
- **Any System:**
  - Star flag *"temporal_probe_system_3"* is set
- **Any System:**
  - Star flag *"temporal_probe_system_4"* is set
- **Any System:**
  - Star flag *"temporal_probe_system_5"* is set

### Effects

- **The owner:**
  - **Begin event chain:**
    - Event Chain: Temp Probe Chain
    - **Target:** root.owner
- ***Behind the scenes:***
  - **Pick a random system:**
    - **Where:**
      - Star flag *"temporal_probe_system_1"* is set
    - Remember this as target *"temporal_probe_system_1"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"temporal_probe_system_2"* is set
    - Remember this as target *"temporal_probe_system_2"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"temporal_probe_system_3"* is set
    - Remember this as target *"temporal_probe_system_3"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"temporal_probe_system_4"* is set
    - Remember this as target *"temporal_probe_system_4"*
  - **Pick a random system:**
    - **Where:**
      - Star flag *"temporal_probe_system_5"* is set
    - Remember this as target *"temporal_probe_system_5"*
  - **Create a point of interest:**
    - Id: Temporal Probe Poi.1
    - Name: First likely buoys place
    - Desc: Chroniton signatures indicate a log buoy
    - Event Chain: Temp Probe Chain
    - Location: Event Target:Temporal Probe System 1
  - **Create a point of interest:**
    - Id: Temporal Probe Poi.2
    - Name: Second likely buoys place
    - Desc: Chroniton signatures indicate a log buoy
    - Event Chain: Temp Probe Chain
    - Location: Event Target:Temporal Probe System 2
  - **Create a point of interest:**
    - Id: Temporal Probe Poi.3
    - Name: Third likely buoys place
    - Desc: Chroniton signatures indicate a log buoy
    - Event Chain: Temp Probe Chain
    - Location: Event Target:Temporal Probe System 3
  - **Create a point of interest:**
    - Id: Temporal Probe Poi.4
    - Name: Fourth likely buoys place
    - Desc: Chroniton signatures indicate a log buoy
    - Event Chain: Temp Probe Chain
    - Location: Event Target:Temporal Probe System 4
  - **Create a point of interest:**
    - Id: Temporal Probe Poi.5
    - Name: Fifth likely buoys place
    - Desc: Chroniton signatures indicate a log buoy
    - Event Chain: Temp Probe Chain
    - Location: Event Target:Temporal Probe System 5

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `temp_probe_chain`

- **Title:** none in the data
- **Counters:** `probes_searched` (goal 5)
- **Picture:** `sth_GFX_krenim_probe`
- **Source file:** `STH_krenim_event_chains.txt`
- **Other events referring to it (11):** [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.3.md) (`sth_krenim_flavour.3`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.4.md) (`sth_krenim_flavour.4`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.5.md) (`sth_krenim_flavour.5`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.6.md) (`sth_krenim_flavour.6`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.7.md) (`sth_krenim_flavour.7`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.10.md) (`sth_krenim_flavour.10`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.11.md) (`sth_krenim_flavour.11`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`)

## Flags set by this event

`temporal_probe_system_1`, `temporal_probe_system_2`, `temporal_probe_system_3`, `temporal_probe_system_4`, `temporal_probe_system_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
