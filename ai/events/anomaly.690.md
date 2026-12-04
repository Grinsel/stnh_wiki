# Ammonia Biosphere

- **Type:** Event
- **ID:** `anomaly.690`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.690](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.690)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Ammonia Biosphere (text key `anomaly.690.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_alien_nature` ([image](https://www.stnewhorizons.org/pictures/alien_nature.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

Although toxic to most forms of known life, \[From.GetName\] supports a thriving ecology within the high pressure of its atmosphere. Life here uses ammonia instead of water as a solvent, and has developed in ways that differ significantly from previously established ecological models. Its study would greatly benefit our knowledge of xeno biology.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 2 days

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Ammonia Biosphere"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Ruins

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Ammonia Biosphere](https://www.stnewhorizons.org/ai/events/anomaly.690.md) (`anomaly.690`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
