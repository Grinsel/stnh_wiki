# Black Hole Investigation

- **Type:** Event
- **ID:** `STH_investigations.11`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.11](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Black Hole Investigation (text key `STH_investigations.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

\[investigating_ship.GetName\] has completed their detailed scans of their assigned Black Hole. A great deal of scientific information was pulled back from the investigation in addition to a number of rare materials found in proximity to the Black Hole. \[investigating_ship_leader.GetName\] has requested a transport vessel to follow up and collect the materials.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"investigating_ship"*
- **The leader:**
  - Remember this as target *"investigating_ship_leader"*

## Options (1)

1. Mission Completed.

## Option 1 of 1: Mission Completed.

Button text key: `STH_investigations.11.a`

### Effects

- **The leader:**
  - +250 Add Experience
- **The owner:**
  - **Add Stored Research:**
    - Type: Physics
    - `amount = 50`
  - **Randomly choose one of:**
    - **10:**
      - Large Fixed Deuterium Reward: **yes**
    - **10:**
      - Huge Fixed Boronite Reward: **yes**
    - **10:**
      - Huge Fixed Time Crystal Reward: **yes**
    - **10:**
      - Huge Fixed Tallonian Reward: **yes**
    - **10:**
      - Huge Fixed Trellium Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.10.md) (`STH_investigations.10`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.11.md) (`STH_investigations.11`) <- **this event**
- depth 1: [Ship being pulled into Black Hole](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) (`STH_investigations.12`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.13.md) (`STH_investigations.13`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_investigations.14.md) (`STH_investigations.14`)
- depth 2: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_investigations.15.md) (`STH_investigations.15`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
