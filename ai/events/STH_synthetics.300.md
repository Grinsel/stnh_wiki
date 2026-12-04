# STH_synthetics.300

- **Type:** Event
- **ID:** `STH_synthetics.300`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.300](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Create a new fleet:**
    - Name: La Sirena
    - **Settings:**
      - Spawn Debris: **yes**
- **The newly created fleet:**
  - Transfer ownership to: The root scope
  - **Create a new ship:**
    - Name:
    - Design: La Sirena
  - **Set Location:**
    - **Target:** root.capital_scope
    - +50 Distance
    - Angle:
  - Set fleet flag *"the_la_sirena"*
  - Apply modifier **"Dedicated Named Vessel"**
  - Apply modifier **"TNG2"**

## Flags set by this event

`the_la_sirena`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
