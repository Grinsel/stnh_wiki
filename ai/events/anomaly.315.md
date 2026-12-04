# Aerostat Colonies

- **Type:** Event
- **ID:** `anomaly.315`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.315](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.315)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Aerostat Colonies (text key `anomaly.315.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_gas_giant` ([image](https://www.stnewhorizons.org/pictures/gas_giant.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A ruined network of aerostat colonies dating back at least three millennia can be found in low orbit of this gas giant. Their original function appears to have been gas mining, but they have since been abandoned and reoccupied by many different races and pirate groups.

The colonies have been thoroughly stripped of anything even remotely valuable, but the mere fact that they are still aloft after all this time makes them an interesting subject of engineering research.

## Description variant 2 of 2

A ruined network of aerostat colonies dating back at least three millennia can be found in low orbit of this gas giant. Their original function appears to have been gas mining, but they have since been abandoned and reoccupied by many different races and pirate groups.

The colonies have been thoroughly stripped of anything even remotely valuable, but the mere fact that they are still aloft after all this time makes them an interesting subject of knowledge to assimilate.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Aerostat Colonies"** for -1 days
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
- depth 2: [Aerostat Colonies](https://www.stnewhorizons.org/ai/events/anomaly.315.md) (`anomaly.315`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
