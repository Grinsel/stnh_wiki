# Diplomatic Success On \[FromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_observation.100`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.100](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** Diplomatic Success On \[FromFrom.GetName\] (text key `STH_observation.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `FROMFROM`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_observation_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], the diplomatic efforts of the \[Root.GetName\] have succeeded in convincing my people to participate more fully in galactic affairs.

While we had forgone the exploitation of warp technology in order to focus our energies toward affairs on \[FromFrom.GetName\], the underlying technologies have been known to us for some time. I firmly believe our peoples can prosper together, in peace.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - **Observation Outpost Owner:**
  - **Observation Outpost:**
    - Dismantle: **yes**
  - **The owner:**
    - Remember this as target *"primitive_country"*
  - **The star system:**
    - **If the following is true:**
      - **Starbase:**
        - **The owner:**
          - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "primitive country"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: Target "primitive country"
  - **Target "primitive country":**
    - Remove country flag *"prewarp_age"*
    - Set Country Type: Fail text
    - Force Add Civic: Domestic Focus
    - Apply opinion modifier *"opinion_enlightened_us"* towards The root scope

## Options (1)

1. Welcome to the galactic community.

## Option 1 of 1: Welcome to the galactic community.

Button text key: `STH_observation.100.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
