# Planetary Devastation Relief Mission

- **Type:** Event
- **ID:** `STH_militaryship.22`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.22](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Planetary Devastation Relief Mission (text key `STH_militaryship.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_planet_devastation` ([image](https://www.stnewhorizons.org/pictures/devastation.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Thanks to the hard work of our relief aid teams a dent has been made into the total devastation on \[planetDevastationTarget.GetName\]. The work is not complete but the population are at least out of immediate danger.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: PlanetDevastationTarget
  - -40 Add Planet Devastation
  - Apply modifier **"Citizen Happiness"** for 360 days
  - Remove Carrier Flag: PlanetDevastationTarget

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_militaryship.22.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
