# Pirate Treasure

- **Type:** Event
- **ID:** `anomaly.5`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Pirate Treasure (text key `anomaly.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

This asteroid appears to have been used intermittently as a base by a band of alien pirates roughly one thousand years ago. By entering the base, we managed to recover their abandoned treasure hoard. It consisted largely of stolen trinkets and artifacts, but some of it still appears to be of value.

## Description variant 2 of 2

This asteroid appears to have been used intermittently as a base by imperfect beings one thousand cycles ago. A drone retrieval team entered the base and managed to recover abandoned material. It consisted largely of crude trinkets and artifacts, but some of it may be of value to the Collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. These ill-gotten gains shall serve us well.
2. It will be assimilated.

## Option 1 of 2: These ill-gotten gains shall serve us well.

Button text key: `anomaly.5.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 6`
    - `min = 100`
    - `max = 1000`

## Option 2 of 2: It will be assimilated.

Button text key: `anomaly.5.a.borg`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Is an Assimilator empire
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 6`
    - `min = 100`
    - `max = 1000`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Pirate Treasure](https://www.stnewhorizons.org/ai/events/anomaly.5.md) (`anomaly.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
