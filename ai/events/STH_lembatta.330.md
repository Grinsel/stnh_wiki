# The Horizon Echo

- **Type:** Event
- **ID:** `STH_lembatta.330`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.330](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.330)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Horizon Echo (text key `STH_lembatta.330.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The patrol reacquires the Horizon Signal, this time as a coherent echo at the edge of the Outer Buoy's range. The pattern is too weak to identify a destination, but a dedicated science mission could test whether it is a surviving Acheron relay or something answering from beyond the old lanes.

## Options (2)

1. Authorise a bounded analysis of the Horizon Echo.
2. Chart the signal and preserve the data for the field office.

## Option 1 of 2: Authorise a bounded analysis of the Horizon Echo.

Button text key: `STH_lembatta.330.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"lembatta_horizon_echo_unlocked"* is set

### Effects

- **The owner:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Outer Buoy
    - **Enable special project:**
      - Name: LEMBATTA HORIZON ECHO PROJECT
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_horizon_echo_unlocked"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +100 Add Experience

### Flags set

`lembatta_horizon_echo_unlocked`

## Option 2 of 2: Chart the signal and preserve the data for the field office.

Button text key: `STH_lembatta.330.b`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Flags set by this event

`lembatta_horizon_echo_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
