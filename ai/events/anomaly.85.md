# Gossiping Planets

- **Type:** Event
- **ID:** `anomaly.85`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.85](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.85)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Gossiping Planets (text key `anomaly.85.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

Irregular electromagnetic bursts from \[From.GetName\] and its neighboring planets intrigue the crew of the \[Root.GetName\]. Further study reveals that the bursts are coded communications, though the contents are fairly banal. The electromagnetic activity suddenly ceases, as if in response to the eavesdropping, but not before the \[Root.GetName\] has cataloged the self-reported statuses of \[From.GetName\] and every other planet in the system.

## Options (1)

1. Use the data to further research long-range communications.

## Option 1 of 1: Use the data to further research long-range communications.

Button text key: `anomaly.85.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
