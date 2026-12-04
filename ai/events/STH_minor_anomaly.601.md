# One Small Step

- **Type:** Event
- **ID:** `STH_minor_anomaly.601`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.601](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.601)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** One Small Step (text key `STH_minor_anomaly.601.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_planet_landing` ([image](https://www.stnewhorizons.org/pictures/planet_landing.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

The expedition team has located the site and has begun investigating, looking for signs of our early spaceflight to this planet. Scanners trained on any signs of the metals used to construct the spacecraft used to reach this planet, with local news reports keeping a close eye on the progress being made.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Keep Investigating.

## Option 1 of 1: Keep Investigating.

Button text key: `STH_minor_anomaly.601.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
- **The source:**
  - +3 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
