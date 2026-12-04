# Debris Field

- **Type:** Event
- **ID:** `anomaly.320`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.320](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.320)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Debris Field (text key `anomaly.320.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_gas_giant` ([image](https://www.stnewhorizons.org/pictures/gas_giant.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The strong gravity well of \[From.GetName\] has pulled in a massive amount of space debris which has formed a dense layer around parts of the gas giant. Most of it appears to be wreckage from a series of space battles fought in the system several millennia ago.

Scavengers have already scoured the debris of valuable technologies and artifacts, but a mining station should be able to recycle the metal.

## Description variant 2 of 2

The strong gravity well of \[From.GetName\] has pulled in a massive amount of space debris which has formed a dense layer around parts of the gas giant. Most of it appears to be wreckage from a series of space battles fought in the system several millennia ago.

Scavengers have already scoured the debris of valuable technologies and artifacts, but a mining station should be able to recycle the metal and add it to serve the Collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Debris Field"** for -1 days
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
- depth 2: [Debris Field](https://www.stnewhorizons.org/ai/events/anomaly.320.md) (`anomaly.320`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
