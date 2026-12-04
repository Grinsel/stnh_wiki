# Planetary Devastation Relief Mission

- **Type:** Event
- **ID:** `STH_militaryship.24`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.24](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Planetary Devastation Relief Mission (text key `STH_militaryship.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_planet_devastation` ([image](https://www.stnewhorizons.org/pictures/devastation.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

\[Root.GetRulerName\], our efforts to stabilize \[planetDevastationTarget.GetName\] has gone terribly wrong it appears we did not prepare or provide enough resources. Faulty equipment has misfired and triggered further damage to the planet and potential further consequences.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: PlanetDevastationTarget
  - +20 Add Planet Devastation
  - Apply modifier **"Happiness"** for 360 days
  - **Randomly choose one of:**
    - **10:**
      - Apply modifier **"Recent Tectonic Event"** for 360 days
    - **10:**
      - Apply modifier **"Forest Fire"** for 360 days
    - **10:**
      - Apply modifier **"Hazardous Weather"** for 360 days
    - **10:**
      - Apply modifier **"Unstable Tectonics"** for 360 days
  - Remove Carrier Flag: PlanetDevastationTarget

## Options (1)

1. Disaster.

## Option 1 of 1: Disaster.

Button text key: `STH_militaryship.24.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
