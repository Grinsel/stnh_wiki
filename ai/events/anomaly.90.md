# Grasping Vines

- **Type:** Event
- **ID:** `anomaly.90`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.90](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.90)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Grasping Vines (text key `anomaly.90.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_big_landing_ship` ([image](https://www.stnewhorizons.org/pictures/big_landing_ship.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The dense grasses of \[From.GetName\] respond to the \[Root.GetName\]'s exploratory probes by disassembling them in a spectacularly violent manner. As sinewy vines reach for the ship far above, the relative lack of animal life on the planet starts making sense.

A Special Project has been issued for further study of the planet's plant life.

## Options (1)

1. A triffidian menace.

## Option 1 of 1: A triffidian menace.

Button text key: `anomaly.90.a`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Plant Aggression
    - Location: This
    - Owner: Root
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.1](https://www.stnewhorizons.org/ai/events/story.1.md) after 30 days

### Triggers events

- [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)

## Triggers (1)

Events this event fires:

- [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ocean Beneath the Ice](https://www.stnewhorizons.org/ai/events/anomaly.2510.md) (`anomaly.2510`)
- depth 1: [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)
- depth 2: [Old-Timey Tunes](https://www.stnewhorizons.org/ai/events/anomaly.105.md) (`anomaly.105`)
- depth 2: [Nimkip](https://www.stnewhorizons.org/ai/events/anomaly.180.md) (`anomaly.180`)
- depth 2: [Fragments of Life](https://www.stnewhorizons.org/ai/events/anomaly.4005.md) (`anomaly.4005`)
- depth 2: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`)
- depth 2: [Grasping Vines](https://www.stnewhorizons.org/ai/events/anomaly.90.md) (`anomaly.90`) <- **this event**
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`)
- depth 3: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
