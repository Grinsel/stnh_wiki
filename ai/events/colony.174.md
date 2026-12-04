# Special Project Completed

- **Type:** Event
- **ID:** `colony.174`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.174](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.174)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `colony_events.txt`

## Description

With the assistance of our Science Ship, colonial authorities on \[From.From.GetName\] have finished cleaning up the \[From.From.GetPlanetMoon\]'s orbital space. It has now been made safe for satellites and civilian travel.

As it turns out, a lot of the debris consisted of valuable minerals from the \[From.From.GetPlanetMoon\]'s surface that had been used in satellite construction. We were able to salvage a significant amount, netting a tidy profit in the process.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The source's source:**
  - Remove modifier **"Orbital Debris"**
  - **The owner:**
    - **Gain monthly resources (scaled):**
      - Resource: Minerals
      - `value = 6`
      - `min = 100`
      - `max = 1000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
