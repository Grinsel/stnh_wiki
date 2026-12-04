# Fender Bender

- **Type:** Event
- **ID:** `anomaly.270`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.270](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.270)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Fender Bender (text key `anomaly.270.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_asteroid_approaching_planet` ([image](https://www.stnewhorizons.org/pictures/asteroid_approaching_planet.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

While the crater in question was most likely the result of a regular meteorite impact, the complex patterns in the resulting depression originated at a later time.

Science Officer \[Root.GetLeaderName\] argues that these surface-level patterns are not the result of an impact but a collision, one between asteroid \[From.GetName\] and some unspecified orbital installation or ship of alien make.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. How odd.

## Option 1 of 1: How odd.

Button text key: `anomaly.270.a`

**Tooltip:** *Adds the Circuits in the Dust modifier to \[From.GetName\]: +3* (key `anomaly.270.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Circuits in the Dust"** for -1 days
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
- depth 2: [Fender Bender](https://www.stnewhorizons.org/ai/events/anomaly.270.md) (`anomaly.270`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
