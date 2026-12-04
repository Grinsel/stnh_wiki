# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.2571`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2571](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2571)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

We were successful in our attempt to record the collision between \[CollisionLocation.GetName\] and its moon! The event was captured from several different angles, and transmitted live throughout our space. Most importantly, our scientists under the leadership of \[Root.GetLeaderName\] were able to record a large amount of valuable physics data that will surely benefit our research.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"CollisionLocation"*

## Options (1)

1. Marvelous.

## Option 1 of 1: Marvelous.

Button text key: `MARVELOUS`

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
