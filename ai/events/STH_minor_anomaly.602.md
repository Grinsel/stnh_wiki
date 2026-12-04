# One Small Step

- **Type:** Event
- **ID:** `STH_minor_anomaly.602`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.602](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.602)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** One Small Step (text key `STH_minor_anomaly.602.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_planet_landing` ([image](https://www.stnewhorizons.org/pictures/planet_landing.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

Our archeology teams have successfully uncovered the site of vast historical significance, the site of our first landing on this world, a fantastic discovery.

As our teams prepare to handover to historians, this serves as a reminder of how far we have come as a species.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. A fantastic Find.

## Option 1 of 1: A fantastic Find.

Button text key: `STH_minor_anomaly.602.a`

### Effects

- **The leader:**
  - +50 Add Experience
- **The owner:**
  - Huge Fixed Artifacts Reward: **yes**
  - **Give Specimen:**
    - Key: Ancient Flag

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
