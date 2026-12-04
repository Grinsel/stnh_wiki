# Alien Drag Racing

- **Type:** Event
- **ID:** `anomaly.265`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.265](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.265)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Alien Drag Racing (text key `anomaly.265.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_archaeological_dig` ([image](https://www.stnewhorizons.org/pictures/archaeological_dig.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The crater on \[From.GetName\] exhibits long, irregular marks imprinted into the relatively soft upper layers of the asteroid. Science Officer \[Root.GetLeaderName\] has recovered some interesting unexpected wreckage from the edges of the depression; wheeled vehicles, seemingly personal transports rather than research craft.

The crew of the \[Root.GetName\] speculate that the crater may once have been used for sport, with some alien species pitting their personal locomotion devices against each other in tests of mechanical strength or speed in near-zero-G.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. Vroom.

## Option 1 of 1: Vroom.

Button text key: `anomaly.265.a`

**Tooltip:** *Adds the Skid Marks modifier to \[From.GetName\]: +6* (key `anomaly.265.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Skid Marks"** for -1 days
    - Add deposit: **Ancient Wreckage**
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
- depth 2: [Alien Drag Racing](https://www.stnewhorizons.org/ai/events/anomaly.265.md) (`anomaly.265`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
