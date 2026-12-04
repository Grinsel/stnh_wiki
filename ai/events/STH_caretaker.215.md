# The Undine Rifts

- **Type:** Event
- **ID:** `STH_caretaker.215`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.215](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.215)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The Undine Rifts (text key `STH_caretaker.215.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Following our efforts to repel the Undine threat and the destruction of their invasion fleets, our scientists believe with a little research they can permanently close the rifts into our space and rid the threat of the Undine from our borders.

## Trigger Conditions

The event can only fire if:

- Country flag *"VOY_Endgame_Undine_Fight_End"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_Endgame_Undine_Fight_End"*

## Options (2)

1. The rifts are an opportunity, leave them open.
2. They must be closed.

## Option 1 of 2: The rifts are an opportunity, leave them open.

Button text key: `STH_caretaker.215.a`

## Option 2 of 2: They must be closed.

Button text key: `STH_caretaker.215.b`

### Effects

- **Enable special project:**
  - Name: The Fluidic Breaches
  - Location: Root.Capital Scope
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.214.md) (`STH_caretaker.214`) - via option 1 "Time to welcome home our voyagers."

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 17.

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
- depth 16: [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.214.md) (`STH_caretaker.214`)
- depth 17: [The Undine Rifts](https://www.stnewhorizons.org/ai/events/STH_caretaker.215.md) (`STH_caretaker.215`) <- **this event**

## Flags set by this event

`VOY_Endgame_Undine_Fight_End`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
