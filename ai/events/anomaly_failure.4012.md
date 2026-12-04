# Critical Failure

- **Type:** Event
- **ID:** `anomaly_failure.4012`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4012](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4012)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Critical Failure (text key `DISC_CRITICAL_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `failures.txt`

## Description

We are receiving a distress signal from the \[Root.GetName\]. The crew has gone mad and are killing each other! The captain has lost all control, sending help would be futile at this point. Could this have anything to do with that derelict ship they recently investigated?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - **The fleet:**
    - **Kill leader:**
      - Class: Scientist
      - Show Notification: **no**
    - Destroy Fleet: This
- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Terrible news...

## Option 1 of 1: Terrible news...

Button text key: `TERRIBLE`

**Tooltip:** *The \[Root.GetName\] is destroyed.* (key `anomaly_failure.4012.a.tooltip`)

## Triggered By (1)

Events that fire this event:

- [Special Project Failed](https://www.stnewhorizons.org/ai/events/anomaly_failure.4011.md) (`anomaly_failure.4011`) - via option 1 "Worrying."

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Critical Failure](https://www.stnewhorizons.org/ai/events/anomaly_failure.4012.md) (`anomaly_failure.4012`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
