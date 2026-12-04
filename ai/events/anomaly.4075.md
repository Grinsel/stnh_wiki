# Strength from Small Places

- **Type:** Event
- **ID:** `anomaly.4075`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4075](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4075)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Strength from Small Places (text key `anomaly.4075.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_microscopic_life` ([image](https://www.stnewhorizons.org/pictures/microscopic_life.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Having probed the frozen landscapes of the \[From.GetPlanetMoon\] \[From.GetName\] we think we have struck something big. Science Officer \[Root.GetLeaderName\] speaks of a bacterial lifeform unlike any other. It bonds with other individuals to form large "blankets" that are durable yet light, and also act like solar cells. They absorb solar energy with surprising efficiency - most likely a result of evolution favoring those who could gather more heat in the harsh climate.

Our researchers back home could surely find some use for this information.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.1](https://www.stnewhorizons.org/ai/events/story.1.md) after 30 days

## Options (2)

1. Find out if it can improve energy production.
2. Try and find a military use.

## Option 1 of 2: Find out if it can improve energy production.

Button text key: `anomaly.4075.a`

**Tooltip:** *Send to our homeworld for study. Results will take a while to process.* (key `anomaly.4075.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.4076](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) after 30 days

### Triggers events

- [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`)

## Option 2 of 2: Try and find a military use.

Button text key: `anomaly.4075.b`

**Tooltip:** *Send to our homeworld for study. Results will take a while to process.* (key `anomaly.4075.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **Advanced Field Manipulations**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.4077](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) after 30 days

### Triggers events

- [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`)

## Triggers (3)

Events this event fires:

- [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`) - from option 1
- [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`) - from option 2
- [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`)
- depth 1: [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)
- depth 2: [Old-Timey Tunes](https://www.stnewhorizons.org/ai/events/anomaly.105.md) (`anomaly.105`)
- depth 2: [Nimkip](https://www.stnewhorizons.org/ai/events/anomaly.180.md) (`anomaly.180`)
- depth 2: [Fragments of Life](https://www.stnewhorizons.org/ai/events/anomaly.4005.md) (`anomaly.4005`)
- depth 2: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`) <- **this event**
- depth 2: [Grasping Vines](https://www.stnewhorizons.org/ai/events/anomaly.90.md) (`anomaly.90`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
