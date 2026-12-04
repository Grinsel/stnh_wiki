# Energy Signature

- **Type:** Event
- **ID:** `anomaly.335`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.335](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.335)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Energy Signature (text key `anomaly.335.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[Root.GetName\] has picked up a strange energy signature coming from somewhere deep inside the atmosphere of \[From.GetName\]. It appears to originate from a structure of some kind, possibly the remains of an orbital station, but the atmospheric pressure makes it impossible to approach. Nevertheless, scans of the unique signature have yielded a large amount of valuable physics data.

## Description variant 2 of 2

The \[Root.GetName\] has picked up a strange energy signature coming from somewhere deep inside the atmosphere of \[From.GetName\]. It appears to originate from a structure of some kind, possibly the remains of an orbital station, but the atmospheric pressure makes it impossible to approach. Nevertheless, scans of the unique signature have yielded a large amount of valuable physics data which will be added to the Collective.

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
