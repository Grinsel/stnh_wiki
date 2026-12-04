# Incoming Transmission

- **Type:** Event
- **ID:** `STH_caretaker.204`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.204](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `undine_room` ([image](https://www.stnewhorizons.org/pictures/undine_room.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The weak shall perish!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Undine**
  - Remember this as target *"caretaker_undine"*

## Options (3)

1. Fire!
2. Brace for impact!
3. We won't sacrifice.

## Option 1 of 3: Fire!

Button text key: `STH_caretaker.204.a`

### Shows if

The option is only shown if:

- Country flag *"VOY_Endgame_toxin_torp"* is set

### Effects

- **Response text:** STH Caretaker.204.A.Response
- Trigger event [STH_caretaker.210](https://www.stnewhorizons.org/ai/events/STH_caretaker.210.md) after 4 days
- Apply modifier **"Undine Damage Virus"**

### Triggers events

- [`STH_caretaker.210`](https://www.stnewhorizons.org/ai/events/STH_caretaker.210.md)

## Option 2 of 3: Brace for impact!

Button text key: `STH_caretaker.204.b`

### Shows if

The option is only shown if:

- Country flag *"VOY_Endgame_sacrifice"* is set

### Effects

- **Response text:** STH Caretaker.204.B.Response
- Trigger event [STH_caretaker.210](https://www.stnewhorizons.org/ai/events/STH_caretaker.210.md) after 4 days

### Triggers events

- [`STH_caretaker.210`](https://www.stnewhorizons.org/ai/events/STH_caretaker.210.md)

## Option 3 of 3: We won't sacrifice.

Button text key: `STH_caretaker.204.c.response`

### Effects

- Trigger event [STH_caretaker.208](https://www.stnewhorizons.org/ai/events/STH_caretaker.208.md) after 5 days

### Triggers events

- [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.208.md) (`STH_caretaker.208`)

## Triggered By (2)

Events that fire this event:

- [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.202.md) (`STH_caretaker.202`) - via option 2 "Destroy conduit and return home.", option 3 "The science officer steps forward, using the deflector dish we could send out a pulse that will overload the conduits ability to tap into Fluidic space, this will cut our journey time home, we could warn everyone.", option 4 "We could modify the cure we investigated into a weapon, it will do the most damage and permanently shut down the conduit. With luck it will destroy the Undine vessels on the way through."
- [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.203.md) (`STH_caretaker.203`) - via option 1 "All hands, aband-"

## Triggers (2)

Events this event fires:

- [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.208.md) (`STH_caretaker.208`) - from option 3
- [`STH_caretaker.210`](https://www.stnewhorizons.org/ai/events/STH_caretaker.210.md) - from option 1, option 2

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 20.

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
- depth 20: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
