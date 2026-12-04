# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.5015`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5015](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5015)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ship_in_orbit_3` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit_3.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

A cargo tug escorted by the \[Root.GetName\] has stealthily dropped the cargo pod containing the revolutionary commando unit into Baldarak's atmosphere. Moments later, flashes can be seen coming from deep within the gas giant's cloud layer. Could it be signs of fighting?

## Options (1)

1. We shall see what happens next.

## Option 1 of 1: We shall see what happens next.

Button text key: `anomaly.5015.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.5016](https://www.stnewhorizons.org/ai/events/anomaly.5016.md) after 35 days (random delay up to 40 days)

### Triggers events

- [The Revolutionary Council](https://www.stnewhorizons.org/ai/events/anomaly.5016.md) (`anomaly.5016`)

## Triggers (1)

Events this event fires:

- [The Revolutionary Council](https://www.stnewhorizons.org/ai/events/anomaly.5016.md) (`anomaly.5016`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5015.md) (`anomaly.5015`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5015.md) (`anomaly.5015`) <- **this event**
- depth 1: [The Revolutionary Council](https://www.stnewhorizons.org/ai/events/anomaly.5016.md) (`anomaly.5016`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
