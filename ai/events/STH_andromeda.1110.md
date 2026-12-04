# A second portal

- **Type:** Event
- **ID:** `STH_andromeda.1110`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1110](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** A second portal (text key `STH_andromeda.1110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:second_portal_system`
- **Picture:** `sth_GFX_evt_andromeda` ([image](https://www.stnewhorizons.org/pictures/andromeda.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

Our instruments have detected a new subspace power surge, this time coming from the \[second_portal_system.GetName\] system! A second massive wormhole has appeared, and its energy signature appears to be almost identical to that of the first dimensional rift which opened in our galaxy.

It looks like the mysterious invaders have opened a second gateway to their realm through which they can send even more reinforcements.

## Options (1)

1. This has gone from bad to worse.

## Option 1 of 1: This has gone from bad to worse.

Button text key: `STH_andromeda.1110.a`

### Effects

- **Begin event chain:**
  - Event Chain: Andromeda Invasion Chain 2
  - **Target:** ROOT
- **Create a point of interest:**
  - Id: Extradimensional Invasion Poi.2
  - Name: The Second Portal
  - Desc: A second dimensional portal has appeared in the \[second_portal_system.GetName\] system. Like the first one, it is continuously bringing hostile extradimensional ships into our galaxy.
  - Event Chain: Andromeda Invasion Chain 2
  - Location: Event Target:Second Portal System
- ***Behind the scenes:***
  - **Add Event Chain Counter:**
    - Event Chain: Andromeda Invasion Chain 2
    - Counter: Dimensional Anchors Active
    - `amount = 1`

## Triggered By (1)

Events that fire this event:

- [`STH_andromeda.1100`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1260`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1260.md)
- depth 5: [`STH_andromeda.1100`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1100.md)
- depth 6: [A second portal](https://www.stnewhorizons.org/ai/events/STH_andromeda.1110.md) (`STH_andromeda.1110`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `andromeda_invasion_chain_2`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_2` (goal ), `andromeda_kills_us_2` (goal ), `andromeda_kills_others_2` (goal ), `andromeda_victims_2` (goal ), `andromeda_planets_2` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
