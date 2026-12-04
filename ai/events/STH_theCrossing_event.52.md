# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.52`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.52](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.52)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

Intentionally disabling the environmental controls in areas of the ship with crew possessed by the wisps, the ship's doctor plans to bring the affected crew close to death before reviving them, in the assumption that the wisps are unable to inhabit the deceased.

The approach fails however, and the wisps leave the ship only after the affected crew had been dead for too long to revive.

The decimated crew of the \[Root.GetFleetName\] can now proceed with the original plan and escape the interior of the alien vessel.

The extent of the damage to the alien vessel is far greater than expected. It erupts in a burst of plasma, moments after the \[Root.GetFleetName\] clears the blast radius.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_theCrossing_event.52.a`

### Effects

- **The leader:**
  - +100 Add Experience
- **The owner:**
  - Small Scaling Society Reward: **yes**
  - Moderate Crew Cost: **yes**
- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.50.md) (`STH_theCrossing_event.50`) - via option 1 "Rescue possessed crew members."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`)
- depth 3: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.50.md) (`STH_theCrossing_event.50`)
- depth 4: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.52.md) (`STH_theCrossing_event.52`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
