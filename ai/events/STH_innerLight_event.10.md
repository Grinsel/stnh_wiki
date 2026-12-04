# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.10`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.10](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight1` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

The \[Root.GetFleetName\] slowly pulls away from the probe. While the probe grows more distant, the output from the nucleonic beam appears to increase to compensate for the distance.

## Options (2)

1. Keep going.
2. Hold steady.

## Option 1 of 2: Keep going.

Button text key: `STH_innerLight_event.10.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_innerLight_event.11](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.11.md) after 3 days
    - **10:**
      - Trigger event [STH_innerLight_event.11](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.11.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.11.md) (`STH_innerLight_event.11`)

## Option 2 of 2: Hold steady.

Button text key: `STH_innerLight_event.10.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_innerLight_event.7](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) after 3 days

### Triggers events

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`)

## Triggered By (1)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`) - via option 3 "Reverse thrusters."

## Triggers (2)

Events this event fires:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`) - from option 2
- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.11.md) (`STH_innerLight_event.11`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
