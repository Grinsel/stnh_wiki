# Planetary Devastation Relief Mission

- **Type:** Event
- **ID:** `STH_militaryship.23`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.23](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Planetary Devastation Relief Mission (text key `STH_militaryship.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_planet_devastation` ([image](https://www.stnewhorizons.org/pictures/devastation.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

The efforts required to reduce the devastation to the planet were more than we anticipated and during our attempts to salvage the situation we appear to have caused additional harm to the planet and lowered the morale of those already impacted by the recent events.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: PlanetDevastationTarget
  - +10 Add Planet Devastation
  - Apply modifier **"Happiness"** for 360 days
  - Remove Carrier Flag: PlanetDevastationTarget

## Options (1)

1. OK.

## Option 1 of 1: OK.

Button text key: `STH_militaryship.23.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
