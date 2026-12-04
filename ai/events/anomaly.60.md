# Exotic Radiation

- **Type:** Event
- **ID:** `anomaly.60`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.60](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.60)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Exotic Radiation (text key `anomaly.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

This particular asteroid is an extrasolar capture, and appears to have been washed by some kind of exotic radiation as it plummeted through interstellar space before finally settling in the \[From.GetStarName\] system. The original source of this radiation remains unknown, but the \[Root.GetName\] has been able to pick up a wealth of physics data by studying the asteroid's energy emissions.

## Description variant 2 of 2

This particular asteroid is an extrasolar capture, and it appears to have been washed by some kind of exotic radiation as it plummeted through interstellar space before finally settling in the \[From.GetStarName\] system. The original source of this radiation remains unknown to the Collective, but the \[Root.GetName\] has been able to pick up a wealth of physics data useful to the Collective by studying the asteroid's energy emissions.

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
