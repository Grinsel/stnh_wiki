# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.41`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.41](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.41)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

Working with the wisps through possessed volunteers, the \[Root.GetFleetName\] is able to successfully repair the wisps' vessel and provide a number of long-term maintenance systems that should prevent further damage for a number of years to come.

The wisps are grateful, and offer a cache of scientific data in return for the \[Root.GetFleetName\]'s assistance.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_theCrossing_event.41.a`

### Effects

- **The leader:**
  - +250 Add Experience
- **The owner:**
  - Medium Scaling Society Reward: **yes**
- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.40.md) (`STH_theCrossing_event.40`) - via option 1 "Offer to repair the vessel."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`)
- depth 3: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.40.md) (`STH_theCrossing_event.40`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.41.md) (`STH_theCrossing_event.41`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
