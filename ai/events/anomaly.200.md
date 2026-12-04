# Geothermal

- **Type:** Event
- **ID:** `anomaly.200`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.200](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.200)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Geothermal (text key `anomaly.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_dead_city` ([image](https://www.stnewhorizons.org/pictures/dead_city.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The measured pounding observed from orbit is the motion of immense and ancient geothermal extractors, breathing their last. Built and then abandoned at some point in the distant past, the vast batteries of disintegrating machinery have been pumping up superheated fluids from the planet's core ever since.

Their storage capacitors are all broken or leaking, but some energy can still be siphoned from them.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 12`
    - `min = 150`
    - `max = 2000`
- **The source:**
  - ***Behind the scenes:***
    - Add deposit: **Ancient Wreckage**

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Geothermal](https://www.stnewhorizons.org/ai/events/anomaly.200.md) (`anomaly.200`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
