# Planetary Devastation Relief Mission

- **Type:** Event
- **ID:** `STH_militaryship.21`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.21](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Planetary Devastation Relief Mission (text key `STH_militaryship.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Thanks to the hard work of our relief aid teams most of the damage to \[planetDevastationTarget.GetName\] has been repaired and whilst those lost can never be brought back, we have at least made the lives of those that remain on the planet much better.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: PlanetDevastationTarget
  - -75 Add Planet Devastation
  - Apply modifier **"Citizen Happiness"** for 720 days
  - Remove modifier **"Planet Devastation"**
  - Remove Carrier Flag: PlanetDevastationTarget

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `sth_good_news`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
