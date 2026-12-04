# Towed Asteroid

- **Type:** Event
- **ID:** `anomaly.660`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.660](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.660)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Towed Asteroid (text key `anomaly.660.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

For some reason, someone has towed an asteroid into a stable orbit around \[From.GetName\]. The massive engine sections and braking thrusters can still be found on the surface, although they have long since been rendered inoperable. Whoever did this also mined the asteroid for minerals, but these operations were seemingly abandoned shortly after they begun.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Towed Asteroid"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Wreckage

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Towed Asteroid](https://www.stnewhorizons.org/ai/events/anomaly.660.md) (`anomaly.660`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
