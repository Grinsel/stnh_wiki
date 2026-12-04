# Adrift

- **Type:** Event
- **ID:** `anomaly.4085`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4085](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4085)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Adrift (text key `anomaly.4085.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

We have discovered an alien ship adrift among the asteroids surrounding \[From.GetName\]. It is not responding to our hailing signals. Whether this is due to it being unable to interpret our signal, or perhaps some other reason, we do not know.

Science Officer \[Root.GetLeaderName\] recommends that a construction ship be dispatched to tow this stricken vessel out of the debris field. If left untouched, there is a risk the alien ship may be crushed by the asteroids.

A Special Project has been issued to rescue and investigate the ship.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. Intriguing.
2. Scrap it for materials.

## Option 1 of 2: Intriguing.

Button text key: `INTRIGUING`

### Effects

- **Enable special project:**
  - Name: Adrift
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
- depth 2: [Adrift](https://www.stnewhorizons.org/ai/events/anomaly.4085.md) (`anomaly.4085`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
