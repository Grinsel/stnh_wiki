# Cell Cells

- **Type:** Event
- **ID:** `anomaly.115`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.115](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.115)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Cell Cells (text key `anomaly.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_society_research` ([image](https://www.stnewhorizons.org/pictures/society_research.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

\[From.GetName\] is partially hollow. Within its interior spaces sprawls a dense honeycomb structure crafted of some unknown alloy, housing containers of alien genetic material. By all appearances this is an archive of life, the genetic record of some earlier civilization come and gone. Most of the DNA is hopelessly degraded, but there is still much to learn here.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Ancient Genetic Library"** for -1 days
    - Add deposit: **Ancient Wreckage**
    - Add deposit: **Ancient Ruins**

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
- depth 2: [Cell Cells](https://www.stnewhorizons.org/ai/events/anomaly.115.md) (`anomaly.115`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
