# Careless Pawing

- **Type:** Event
- **ID:** `anomaly.3000`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3000](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Careless Pawing (text key `anomaly.3000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_atmospheric_entry` ([image](https://www.stnewhorizons.org/pictures/atmospheric_entry.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

According to a report from the crew of the \[Root.GetName\], their mission was a failure. Science Officer \[Root.GetLeaderName\] allegedly took manual control of the probe sent to retrieve a sample from the cluster, resulting in a collision between drone and mineral cluster that, while mild, resulted in the mineral cluster breaking apart completely.

The crew is careful to note that the experience has left Science Officer \[Root.GetLeaderName\] somewhat shaken, and the mineral shards should still be of some value.

## Options (2)

1. Its parts are equal to the sum of its parts.
2. The \[Root.Owner.GetName\] finds such carelessness unacceptable.

## Option 1 of 2: Its parts are equal to the sum of its parts.

Button text key: `anomaly.3000.a`

### Effects

- **The leader:**
  - Gain trait: **Carefree**
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Minerals
    - `value = 18`
    - `min = 250`
    - `max = 5000`

## Option 2 of 2: The \[Root.Owner.GetName\] finds such carelessness unacceptable.

Button text key: `anomaly.3000.b`

### Effects

- **The leader:**
  - +50 Add Experience
  - Gain trait: **Stubborn**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
