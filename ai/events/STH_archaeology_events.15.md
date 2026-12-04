# System Malfunction

- **Type:** Event
- **ID:** `STH_archaeology_events.15`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.15](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.15)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** System Malfunction (text key `STH_archaeology_events.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

Unknown system fluctuations have caused numerous plasma conduit line overloads at manned consoles onboard the ship, resulting in explosions and numerous casualties.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_archaeology_events.15.a`

### Effects

- **The owner:**
  - Moderate Crew Cost: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
