# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.42`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.42](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.42)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

Working with the wisps through possessed volunteers, the \[Root.GetFleetName\] attempts to repair the wisp's vessel and provide a number of long-term maintenance systems that should prevent further damage for a number of years to come.

While the repairs appear to be successful at first, after cycling the wisps' primary power regulator, a catastrophic power failure cascades across the entire power distribution network.

A series of explosions erupt across the alien vessel, which erupts in a burst of plasma.

The \[Root.GetFleetName\] is destroyed with the alien vessel.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_theCrossing_event.42.a`

### Effects

- **The fleet:**
  - **Destroy Fleet:**
    - **Target:** this
    - Kill leader: yes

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
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.42.md) (`STH_theCrossing_event.42`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
