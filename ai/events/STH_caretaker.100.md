# Cold Fires

- **Type:** Event
- **ID:** `STH_caretaker.100`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.100](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Cold Fires (text key `STH_caretaker.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_caretakerArray` ([image](https://www.stnewhorizons.org/pictures/caretakerArray.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Long range scans have picked up an unusual reading, further investigation suggests that the readings match those of the Caretaker Array that brought the ship to the Delta Quadrant all those years ago. The crew remember that the original Caretaker mentioned that he had a mate, could this be the long lost second Caretaker? Could this be the way home?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_ColdFire"*

## Options (2)

1. Set a course maximum warp.
2. Maintain current heading.

## Option 1 of 2: Set a course maximum warp.

Button text key: `STH_caretaker.100.a`

**Tooltip:** *Start the Cold Fires mission chain.* (key `STH_caretaker.100.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.101](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) after 10 days (random delay up to 100 days)

### Triggers events

- [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)

## Option 2 of 2: Maintain current heading.

Button text key: `STH_caretaker.100.b`

**Tooltip:** *The Adventure will continue later on.* (key `STH_caretaker.84.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.150](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) after 360 days (random delay up to 100 days)

### Triggers events

- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`)

## Triggered By (3)

Events that fire this event:

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`) - via option 2 "Take the detour."
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.90.md) (`STH_caretaker.90`) - via option 1 "Refuse to help them."
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.91.md) (`STH_caretaker.91`) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`) - from option 1
- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`) - from option 2

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`) <- **this event**

## Flags set by this event

`VOY_ColdFire`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
