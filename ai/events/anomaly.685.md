# Runaway Greenhouse Effect

- **Type:** Event
- **ID:** `anomaly.685`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.685](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.685)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Runaway Greenhouse Effect (text key `anomaly.685.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_dead_city` ([image](https://www.stnewhorizons.org/pictures/dead_city.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

There is evidence that the current climate of \[From.GetName\] is the cause of a runaway greenhouse effect triggered by massive amounts of pollution. The oceans have boiled away and the \[From.GetPlanetMoon\] is permanently enclosed in a dense cloud layer due to the thick atmosphere.

Scattered ruins from the indigenous civilization can still be found on the surface, suggesting an overpopulated culture that perished in the mid to late stages of an Industrial Age.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. What a waste.

## Option 1 of 1: What a waste.

Button text key: `anomaly.670.a`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Runaway Greenhouse Effect"** for -1 days
- **FROM:**
  - Add deposit: **Ancient Ruins**
  - Add deposit: **Anomalous Readings**

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Runaway Greenhouse Effect](https://www.stnewhorizons.org/ai/events/anomaly.685.md) (`anomaly.685`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
