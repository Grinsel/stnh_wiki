# Magnetic Reversal

- **Type:** Event
- **ID:** `anomaly.615`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.615](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.615)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Magnetic Reversal (text key `anomaly.615.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

The magnetic field of \[From.GetName\] experienced a complete reversal while it was being observed by the \[Root.GetName\]. This rare event has interchanged the positions of the \[From.GetPlanetMoon\]'s magnetic poles. Fortunately, it was all recorded by the sensors of our ship, providing our scientists with a lot of valuable data.

## Options (1)

1. Intriguing.

## Option 1 of 1: Intriguing.

Button text key: `INTRIGUING`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
