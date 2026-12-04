# Fire of the Furnace

- **Type:** Event
- **ID:** `anomaly_failure.4037`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4037](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4037)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Fire of the Furnace (text key `anomaly.4035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `failures.txt`

## Description

The radiation readings indicate that this is not the solar system we were looking for.

## Options (1)

1. We have to keep looking.

## Option 1 of 1: We have to keep looking.

Button text key: `anomaly_failure.4037.a`

## Triggered By (1)

Events that fire this event:

- [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`anomaly.4036`](https://www.stnewhorizons.org/ai/events/anomaly.4036.md)
- depth 1: [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly.4037.md) (`anomaly.4037`)
- depth 1: [Fire of the Furnace](https://www.stnewhorizons.org/ai/events/anomaly_failure.4037.md) (`anomaly_failure.4037`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
