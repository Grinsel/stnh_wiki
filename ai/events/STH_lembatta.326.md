# The Missing Flight Recorder

- **Type:** Event
- **ID:** `STH_lembatta.326`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.326](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.326)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Missing Flight Recorder (text key `STH_lembatta.326.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

A fragmentary Acheron flight recorder is detected in a decaying orbit above Onferin. Its data core is intact, but the hull carries evidence of a frantic emergency landing that never reached the colony below. The Accord can preserve the wreck for a patient excavation or take only the navigational data now.

## Options (2)

1. Recover the recorder for an archaeological team.
2. Extract its navigation data and leave the wreck undisturbed.

## Option 1 of 2: Recover the recorder for an archaeological team.

Button text key: `STH_lembatta.326.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"lembatta_acheron_flight_recorder_discovered"* is set

### Effects

- **The owner:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Onferin
    - Create Archaeological Site: The Missing Flight Recorder
  - Set country flag *"lembatta_acheron_flight_recorder_discovered"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +100 Add Experience

### Flags set

`lembatta_acheron_flight_recorder_discovered`

## Option 2 of 2: Extract its navigation data and leave the wreck undisturbed.

Button text key: `STH_lembatta.326.b`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Flags set by this event

`lembatta_acheron_flight_recorder_discovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
