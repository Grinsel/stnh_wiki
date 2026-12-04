# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.2`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

Assuming a hostile intent, the \[Root.GetFleetName\] plots an escape trajectory from the vessel.

For several minutes both ships continue to attempt to accelerate faster than each other, until at last the alien vessel's speed plateaus and the \[Root.GetFleetName\] is able to elude the pursuer.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_theCrossing_event.2.a`

### Effects

- **The leader:**
  - +50 Add Experience
- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`) - via option 2 "Full reverse."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.2.md) (`STH_theCrossing_event.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
