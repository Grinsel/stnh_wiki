# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.20`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.20](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.20)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_theCrossing3` ([image](https://www.stnewhorizons.org/pictures/theCrossing3.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

The \[Root.GetFleetName\]'s weapons appear to have no effect, reduced in intensity by a dampening field within the interior.

## Options (1)

1. Investigate the interior.

## Option 1 of 1: Investigate the interior.

Button text key: `STH_theCrossing_event.20.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theCrossing_event.30](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`)

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`) - via option 1 "Fire weapons!"

## Triggers (1)

Events this event fires:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`) - from option 1

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.20.md) (`STH_theCrossing_event.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
