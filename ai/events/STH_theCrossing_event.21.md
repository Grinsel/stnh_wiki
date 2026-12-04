# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.21`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.21](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.21)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

At first the \[Root.GetFleetName\]'s weapons had minimal effect, reduced in intensity by a dampening field within the interior. The tactical officer inverts the waveform function of the ship's \[Root.Owner.GetMainEnergyWeapon\]s, and the effect is negated enough to punch a hole wide in the outer wall large enough for the \[Root.GetFleetName\] to escape through.

Secondary explosions erupt across the alien vessel, which erupts in a burst of plasma.

The \[Root.GetFleetName\] is free, but severely damaged by the blast.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_theCrossing_event.21.a`

### Effects

- **The owner:**
  - Moderate Crew Cost: **yes**
- +0.25 Reduce Hp Percent
- **The leader:**
  - +50 Add Experience
- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`) - via option 1 "Fire weapons!"

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.21.md) (`STH_theCrossing_event.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
