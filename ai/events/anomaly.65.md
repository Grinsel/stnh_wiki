# Crashed Ore Freighter

- **Type:** Event
- **ID:** `anomaly.65`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.65](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.65)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Crashed Ore Freighter (text key `anomaly.65.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

After identifying an anomaly in the gravity well of \[From.GetName\], the \[Root.GetName\] has discovered the shattered wreckage of an ancient ore superfreighter buried deep within the asteroid's crust. It must have carried a full load when it crashed, and the asteroid's mineral wealth has been revised accordingly.

## Description variant 2 of 2

After identifying an anomaly in the gravity well of \[From.GetName\], the \[Root.GetName\] has discovered the shattered wreckage of an ancient ore superfreighter buried deep within the asteroid's crust. Sensor nodes detect that the cargo is on the surface and the asteroid's mineral wealth has been recategorised accordingly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Crashed Ore Freighter"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Mine

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Crashed Ore Freighter](https://www.stnewhorizons.org/ai/events/anomaly.65.md) (`anomaly.65`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
