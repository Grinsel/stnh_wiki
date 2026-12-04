# Endgame

- **Type:** Event
- **ID:** `STH_caretaker.200`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.200](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Endgame (text key `STH_caretaker.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_NorthwestPassage` ([image](https://www.stnewhorizons.org/pictures/NorthwestPassage.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Captains Log: We have identified a conduit inside a nebula, which appears to open a gateway. Our science team believe that it could pose our best and last chance of making it home. It is unclear who or what built the conduit. The crew are excited and determined a chance to get home doesn't come around often and they are committed to do everything in their power to get home. Voyager has been our home and has gotten us through impossible situations before, one last push and we can complete this journey I will offer the crew the choice in the morning.

## Description variant 2 of 3

Captains Log: We have identified a conduit inside a nebula, which appears to open a gateway. Our science team believe that it could pose our best and last chance of making it home. It is unclear who or what built the conduit. The crew are excited and determined a chance to get home doesn't come around often and they are committed to do everything in their power to get home. I will offer the crew the choice in the morning.

## Description variant 3 of 3

Captains Log: We have identified a conduit inside a nebula, which appears to open a gateway. Our science team believe that it could pose our best and last chance of making it home. It is unclear who or what built the conduit. The crew are excited and determined a chance to get home doesn't come around often and they are committed to do everything in their power to get home. I will offer the crew the choice in the morning.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_Endgame_start"*

## Options (2)

1. Let's do this.
2. We take the long route.

## Option 1 of 2: Let's do this.

Button text key: `STH_caretaker.200.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.201](https://www.stnewhorizons.org/ai/events/STH_caretaker.201.md) after 5 days

### Triggers events

- [Endgame - Staging Ground](https://www.stnewhorizons.org/ai/events/STH_caretaker.201.md) (`STH_caretaker.201`)

## Option 2 of 2: We take the long route.

Button text key: `STH_caretaker.200.b`

## Triggers (1)

Events this event fires:

- [Endgame - Staging Ground](https://www.stnewhorizons.org/ai/events/STH_caretaker.201.md) (`STH_caretaker.201`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 23.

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
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.205.md) (`STH_caretaker.205`)
- depth 19: [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.208.md) (`STH_caretaker.208`)
- depth 20: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`)
- depth 21: [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.202.md) (`STH_caretaker.202`)
- depth 22: [Endgame - Staging Ground](https://www.stnewhorizons.org/ai/events/STH_caretaker.201.md) (`STH_caretaker.201`)
- depth 23: [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.200.md) (`STH_caretaker.200`) <- **this event**

## Flags set by this event

`VOY_Endgame_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
