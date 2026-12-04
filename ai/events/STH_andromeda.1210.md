# Third Portal

- **Type:** Event
- **ID:** `STH_andromeda.1210`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1210](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1210)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Third Portal (text key `STH_andromeda.1210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:third_portal_system`
- **Picture:** `sth_GFX_evt_andromeda` ([image](https://www.stnewhorizons.org/pictures/andromeda.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

A third dimensional portal has appeared in the \[third_portal_system.GetName\] system! Who does this one belong to?

We are picking up a transmission coming from the other side of it.

## Options (1)

1. More bad news.

## Option 1 of 1: More bad news.

Button text key: `STH_andromeda.1210.a`

### Effects

- **Begin event chain:**
  - Event Chain: Andromeda Invasion Chain 3
  - **Target:** ROOT
- **Create a point of interest:**
  - Id: Extradimensional Invasion Poi.3
  - Name: The Third Portal
  - Desc: A third portal has been detected in the \[third_portal_system.GetName\] system. Even now, it is spewing hostile extradimensional ships into our realm of existence.
  - Event Chain: Andromeda Invasion Chain 3
  - Location: Event Target:Third Portal System
- ***Behind the scenes:***
  - ***Behind the scenes:***
    - **Add Event Chain Counter:**
      - Event Chain: Andromeda Invasion Chain 3
      - Counter: Dimensional Anchors Active
      - `amount = 1`
    - Trigger event [STH_andromeda.1211](https://www.stnewhorizons.org/ai/events/STH_andromeda.1211.md)

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_andromeda.1211.md) (`STH_andromeda.1211`)

## Triggered By (1)

Events that fire this event:

- [`STH_andromeda.1200`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1200.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_andromeda.1211.md) (`STH_andromeda.1211`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md)
- depth 5: [`STH_andromeda.1200`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1200.md)
- depth 6: [Third Portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1210.md) (`STH_andromeda.1210`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `andromeda_invasion_chain_3`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_3` (goal ), `andromeda_kills_us_3` (goal ), `andromeda_kills_others_3` (goal ), `andromeda_victims_3` (goal ), `andromeda_planets_3` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
