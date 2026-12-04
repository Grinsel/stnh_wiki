# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.3`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

Assuming a hostile intent, the \[Root.GetFleetName\] plots an escape trajectory from the vessel.

For several minutes both ships continue to attempt to accelerate faster than each other. The alien vessel matches and exceeds every warp factor increment the \[Root.GetFleetName\] is able to achieve, however.

Eventually the two vessels are within metres of each other, as a giant frontal bay door opens on the alien ship in an attempt to bring the \[Root.GetFleetName\] into its interior.

Catastrophically, a miniscule fluctuation in the now combined warp field rebounds between the two ships, crashing them together at near-relativistic speeds. Both vessels are annihilated.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_theCrossing_event.3.a`

### Effects

- **The fleet:**
  - **Destroy Fleet:**
    - **Target:** this
    - Kill leader: yes

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`) - via option 2 "Full reverse."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.3.md) (`STH_theCrossing_event.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
