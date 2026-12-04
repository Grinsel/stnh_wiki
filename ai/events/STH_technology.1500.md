# STH_technology.1500

- **Type:** Event
- **ID:** `STH_technology.1500`
- **Listed in:** [Events > STH_technology](groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1500](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **25:**
    - Trigger event [STH_technology.1501](STH_technology.1501.md) after 1000 days (random delay up to 500 days)
  - **75:**

## Triggered By (1)

Events that fire this event:

- [`STH_technology.3`](STH_technology.3.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Virtuoso](STH_technology.1501.md) (`STH_technology.1501`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`STH_technology.3`](STH_technology.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3`](STH_technology.3.md)
- depth 1: [Light Cruiser Prototype](STH_technology.1200.md) (`STH_technology.1200`)
- depth 1: [Long-Range Explorer Prototype](STH_technology.1201.md) (`STH_technology.1201`)
- depth 1: [Multi-Mission Vessel Prototype](STH_technology.1202.md) (`STH_technology.1202`)
- depth 1: [Heavy Cruiser Prototype](STH_technology.1203.md) (`STH_technology.1203`)
- depth 1: [Advanced Cruiser Prototype](STH_technology.1204.md) (`STH_technology.1204`)
- depth 1: [Exploration Cruiser Prototype](STH_technology.1205.md) (`STH_technology.1205`)
- depth 1: [Heavy Escort Prototype](STH_technology.1206.md) (`STH_technology.1206`)
- depth 1: [`STH_technology.1500`](STH_technology.1500.md) <- **this event**
- depth 2: [Virtuoso](STH_technology.1501.md) (`STH_technology.1501`)

---

[Events index](index.md) | [All areas](../index.md)
