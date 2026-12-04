# Lost in Space

- **Type:** Event
- **ID:** `anomaly.4010`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4010](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4010)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Lost in Space (text key `anomaly.4010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The signal we intercepted was a distress call from a ship in orbit around \[From.GetName\]. The ship is not giving off any heat signatures and seems to be drifting. A Special Project has been issued to investigate what has happened to the crew.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 15 days

## Options (2)

1. Intriguing.
2. We don't have time for this.

## Option 1 of 2: Intriguing.

Button text key: `INTRIGUING`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Set Carrier Flag: Derelict Ship Planet
  - **Create Ambient Object:**
    - Type: Derelict Ship
    - Location: From
  - **Last Created Ambient Object:**
    - Remember this as target *"DerelictShipLocation"*
- **Target "DerelictShipLocation":**
  - **Enable special project:**
    - Name: Derelict Ship
    - Owner: Root
    - Location: This

## Option 2 of 2: We don't have time for this.

Button text key: `NOTIME`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Lost in Space](https://www.stnewhorizons.org/ai/events/anomaly.4010.md) (`anomaly.4010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
