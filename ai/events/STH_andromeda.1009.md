# Andromedan Invasion

- **Type:** Event
- **ID:** `STH_andromeda.1009`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1009](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1009)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** Andromedan Invasion (text key `STH_andromeda.1007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_andromeda` ([image](https://www.stnewhorizons.org/pictures/andromeda.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

The source of the massive power surge we detected earlier has been identified. It comes from some kind of gigantic subspace tear in the \[andromeda_origin_system.GetName\] system. Fleets of strange spacecraft are pouring out of this portal, and early reports speak of indiscriminate attacks against everyone coming into contact with them.

We have intercepted a powerful signal being sent from the arriving vessels to somewhere on the other side of the portal. It sounds like... a war cry.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"andromeda_origin_system"* is set
  - Remember this as target *"andromeda_origin_system"*

## Options (1)

1. This cannot be good.

## Option 1 of 1: This cannot be good.

Button text key: `STH_andromeda.1009.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Begin event chain:**
  - Event Chain: Andromeda Invasion Chain
  - **Target:** ROOT
- **Create a point of interest:**
  - Id: Extradimensional Invasion Poi.1
  - Name: The Dimensional Portal
  - Desc: The portal from which the extradimensional invaders are spilling forth has been detected in the \[extradimensional_system.GetName\] system. They will be able to continuously reinforce their numbers until it has been destroyed.
  - Event Chain: Andromeda Invasion Chain
  - Location: Event Target:Andromeda Origin System
- **Create a point of interest:**
  - Id: Extradimensional Invasion Poi.4
  - Name: Dimensional Anchors
  - Desc: The invaders are building some kind of large space stations that act as dimensional "anchors" - conduits that increase their ability to move ships through their wormhole. The more of these Anchors they bring online, the more often they will be able to bring in reinforcements from their own realm. These Anchors also appear to significantly strengthen the subspace integrity of the Dimensional Portal. The Portal will effectively be invulnerable to weapons as long as there are any active Anchors!
  - Event Chain: Andromeda Invasion Chain
- ***Behind the scenes:***
  - **Add Event Chain Counter:**
    - Event Chain: Andromeda Invasion Chain
    - Counter: Dimensional Anchors Active
    - `amount = 1`
  - Trigger event [STH_andromeda.1010](https://www.stnewhorizons.org/ai/events/STH_andromeda.1010.md)

## Triggered By (1)

Events that fire this event:

- [Galactic Power Surge](https://www.stnewhorizons.org/ai/events/STH_andromeda.1008.md) (`STH_andromeda.1008`) - via option 1 "Keep at it."

## Triggers (1)

Events this event fires:

- [Intercepted Transmission](https://www.stnewhorizons.org/ai/events/STH_andromeda.1010.md) (`STH_andromeda.1010`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [Galactic Power Surge](https://www.stnewhorizons.org/ai/events/STH_andromeda.1008.md) (`STH_andromeda.1008`)
- depth 5: [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1009.md) (`STH_andromeda.1009`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `andromeda_invasion_chain`

- **Title:** none in the data
- **Counters:** `dimensional_anchors_1` (goal ), `andromeda_kills_us_1` (goal ), `andromeda_kills_others_1` (goal ), `andromeda_victims_1` (goal ), `andromeda_planets_1` (goal )
- **Picture:** `sth_GFX_evt_andromeda`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (7):** [Andromedan Invasion](https://www.stnewhorizons.org/ai/events/STH_andromeda.1007.md) (`STH_andromeda.1007`), [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`), [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md), [`STH_andromeda.1281`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1281.md), [`STH_andromeda.1282`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1282.md), [`STH_andromeda.1283`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1283.md), [`STH_andromeda.1321`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1321.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
