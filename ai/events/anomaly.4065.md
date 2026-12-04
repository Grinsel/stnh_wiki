# Mining Your Own Business

- **Type:** Event
- **ID:** `anomaly.4065`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4065](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4065)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Mining Your Own Business (text key `anomaly.4065.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Deep within a crevice of the giant asteroid \[From.GetName\] we have found something astonishing. There is mining gear attached to the rock, digging itself into the vast depth of the asteroid! It stands abandoned, with no sign of who placed it there.

If we can stop the machine we might be able to learn something about the technology used to build it, but we must hurry before random debris crushes it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. Try and stop the machine.
2. Scrap it for materials.

## Option 1 of 2: Try and stop the machine.

Button text key: `anomaly.4065.a`

### Effects

- **Enable special project:**
  - Name: Drill Rampage
  - Owner: Root
  - Location: From

## Option 2 of 2: Scrap it for materials.

Button text key: `SCRAPIT`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Minerals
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
- depth 2: [Mining Your Own Business](https://www.stnewhorizons.org/ai/events/anomaly.4065.md) (`anomaly.4065`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
