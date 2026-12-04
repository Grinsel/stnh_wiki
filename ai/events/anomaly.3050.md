# Grinding Lattice

- **Type:** Event
- **ID:** `anomaly.3050`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3050](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3050)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Grinding Lattice (text key `anomaly.3050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

\[From.GetName\] is crisscrossed by overlapping mineral-composite bands that are elevated above the harsh surface by tall, flexible pylons. Constantly agitated by atmospheric winds, these pylons sway and the overlapping bands rub together to produce sonic waves at what are - to \[Root.Owner.GetSpeciesNamePlural\] - inaudible frequencies.

Science Officer \[Root.GetLeaderName\] reports some difficulty in isolating this audio from the natural background noise of the planet, but notes that the mineral bands could - should we so choose - be broken down and efficiently recycled by the \[Root.Owner.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The source:**
  - Clear Deposits: **yes**

## Options (2)

1. Isolate and study the alien sounds.
2. Make preparations for salvaging the mineral bands.

## Option 1 of 2: Isolate and study the alien sounds.

Button text key: `anomaly.3050.a`

**Tooltip:** *\[From.GetName\]: +9* (key `anomaly.3050.a.tooltip`)

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Meticulous**

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Add deposit: **Ancient Ruins**
    - Add deposit: **Ancient Ruins**
    - Add deposit: **Ancient Ruins**

## Option 2 of 2: Make preparations for salvaging the mineral bands.

Button text key: `anomaly.3050.b`

**Tooltip:** *\[From.GetName\]: +6* (key `anomaly.3050.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Add deposit: **Ancient Mine**
    - Add deposit: **Ancient Mine**

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Grinding Lattice](https://www.stnewhorizons.org/ai/events/anomaly.3050.md) (`anomaly.3050`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
