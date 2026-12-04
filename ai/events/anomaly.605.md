# FTL Impact

- **Type:** Event
- **ID:** `anomaly.605`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.605](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.605)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** FTL Impact (text key `anomaly.605.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

A massive crater on \[From.GetName\] appears to be the result of a collision with a starship. From the size of the crater, we suspect that a ship exiting warp rammed the \[From.GetPlanetMoon\], for reasons unknown, roughly 10,000 years ago.

The \[Root.GetName\] has picked up residual subspace anomalies near the crash site reminiscent of a collapsed warp field, but as the ship itself disintegrated on impact, the theory cannot be verified.

## Options (1)

1. Remarkable.

## Option 1 of 1: Remarkable.

Button text key: `REMARKABLE`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
