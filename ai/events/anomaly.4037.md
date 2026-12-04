# Fire of the Furnace

- **Type:** Event
- **ID:** `anomaly.4037`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4037](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4037)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Fire of the Furnace (text key `anomaly.4035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:planet_1`
- **Picture:** `GFX_evt_star_yellow` ([image](https://www.stnewhorizons.org/pictures/star_yellow.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

We seem to have found the right system! The radiation data of the local star match the ones previously encountered. A Special Project has been issued to perform research on the star.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Remember this as target *"planet_1"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **Target "planet 1":**
  - **Enable special project:**
    - Name: Fire of the Furnace
    - Location: This
    - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md)
- depth 1: [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly.4037.md) (`anomaly.4037`) <- **this event**
- depth 1: [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly_failure.4037.md) (`anomaly_failure.4037`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
