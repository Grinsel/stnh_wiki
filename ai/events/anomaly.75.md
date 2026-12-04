# Rock Brain

- **Type:** Event
- **ID:** `anomaly.75`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.75](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.75)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Rock Brain (text key `anomaly.75.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

A scan of the particularly massive asteroid \[From.GetName\] yields fascinating results. The rock's core is shot through with a network of conductive crystals carrying a weak electric charge. The crew on the \[Root.GetName\] recognize this matrix as a primitive neural lattice and believe the celestial body to be thinking in some capacity, if not fully sapient. They seek permission to excavate the core and transport it to the nearest orbital station for closer study.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (2)

1. Make it so.
2. Make do with what you can study from the surface.

## Option 1 of 2: Make it so.

Button text key: `anomaly.75.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.80](https://www.stnewhorizons.org/ai/events/anomaly.80.md) after 5 days

### Triggers events

- [Rock Migraine](https://www.stnewhorizons.org/ai/events/anomaly.80.md) (`anomaly.80`)

## Option 2 of 2: Make do with what you can study from the surface.

Button text key: `anomaly.75.b`

### Effects

- **The source:**
  - Add deposit: **Anomalous Readings**
  - Add deposit: **Ancient Ruins**
- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Rock Brain"** for -1 days

## Triggers (1)

Events this event fires:

- [Rock Migraine](https://www.stnewhorizons.org/ai/events/anomaly.80.md) (`anomaly.80`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Rock Brain](https://www.stnewhorizons.org/ai/events/anomaly.75.md) (`anomaly.75`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rock Brain](https://www.stnewhorizons.org/ai/events/anomaly.75.md) (`anomaly.75`) <- **this event**
- depth 1: [Rock Migraine](https://www.stnewhorizons.org/ai/events/anomaly.80.md) (`anomaly.80`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
