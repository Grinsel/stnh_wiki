# Atmospheric Ecosystem

- **Type:** Event
- **ID:** `anomaly.300`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.300](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.300)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Atmospheric Ecosystem (text key `anomaly.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_microscopic_life` ([image](https://www.stnewhorizons.org/pictures/microscopic_life.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have discovered a thriving ecosystem in the upper atmosphere of the gas giant \[From.GetName\]. Massive floating creatures, having evolved bodies filled with lighter than air gases, follow the wind currents and feed off the energy released by the gas giant's frequent lightning storms. These beings in turn support colonies of smaller animals that prey on atmospheric plankton and each other.

## Description variant 2 of 2

The Collective has discovered a thriving ecosystem in the upper atmosphere of the gas giant \[From.GetName\]. Massive floating creatures, having evolved bodies filled with lighter than air gases, follow the wind currents and feed off the energy released by the gas giant's frequent lightning storms. These beings in turn support colonies of smaller animals that prey on atmospheric plankton and each other.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.2](https://www.stnewhorizons.org/ai/events/story.2.md) after 30 days

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Atmospheric Ecosystem"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Ruins

## Triggers (1)

Events this event fires:

- [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Asteroid Fauna](https://www.stnewhorizons.org/ai/events/anomaly.10.md) (`anomaly.10`)
- depth 1: [Contact Report: Deep Space Dwellers](https://www.stnewhorizons.org/ai/events/story.2.md) (`story.2`)
- depth 2: [Gigantic Skeleton](https://www.stnewhorizons.org/ai/events/anomaly.2520.md) (`anomaly.2520`)
- depth 2: [Atmospheric Ecosystem](https://www.stnewhorizons.org/ai/events/anomaly.300.md) (`anomaly.300`) <- **this event**
- depth 2: [Silicon Life Forms](https://www.stnewhorizons.org/ai/events/anomaly.695.md) (`anomaly.695`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
