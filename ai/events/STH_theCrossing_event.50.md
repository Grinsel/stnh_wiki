# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.50`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.50](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.50)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_theCrossing4` ([image](https://www.stnewhorizons.org/pictures/theCrossing4.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] and the senior staff devise a plan for escape from the vessel, after noticing that the wisp-like creatures are repulsed by osmium compounds in the \[Root.GetFleetName\]'s hull.

Further scans reveal that Osmium byproducts are highly disruptive to the alien ship's technology.

A plan is set in motion to scatter osmium residue throughout the vessel, before blasting a way through the hull and into open space.

Before the plan can be initiated however, reports across the ship indicate that the wisps have inhabited close to a quarter of the \[Root.GetFleetName\]'s crew.

## Options (2)

1. Rescue possessed crew members.
2. Escape as soon as possible.

## Option 1 of 2: Rescue possessed crew members.

Button text key: `STH_theCrossing_event.50.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `add = 10`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `add = 20`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `add = 30`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `add = 40`
        - **The leader:**
          - Has Total Skill: at least 5
      - Trigger event [STH_theCrossing_event.51](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.51.md) after 1 days
    - **50:**
      - Trigger event [STH_theCrossing_event.52](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.52.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.51.md) (`STH_theCrossing_event.51`)
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.52.md) (`STH_theCrossing_event.52`)

## Option 2 of 2: Escape as soon as possible.

Button text key: `STH_theCrossing_event.50.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theCrossing_event.55](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.55.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.55.md) (`STH_theCrossing_event.55`)

## Triggered By (1)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`) - via option 2 "Investigate countermeasures."

## Triggers (3)

Events this event fires:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.51.md) (`STH_theCrossing_event.51`) - from option 1
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.52.md) (`STH_theCrossing_event.52`) - from option 1
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.55.md) (`STH_theCrossing_event.55`) - from option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`)
- depth 3: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.50.md) (`STH_theCrossing_event.50`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
