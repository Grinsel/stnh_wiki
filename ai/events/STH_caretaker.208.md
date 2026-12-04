# Endgame - Victory

- **Type:** Event
- **ID:** `STH_caretaker.208`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.208](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.208)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_caretaker.208.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_caretaker_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country flag *"undine_vanguard"* is set
    - Is AI-controlled
- **Then do:**
  - Trigger event [STH_caretaker.205](https://www.stnewhorizons.org/ai/events/STH_caretaker.205.md) after 3 days
- **Otherwise:**
  - Trigger event [STH_caretaker.209](https://www.stnewhorizons.org/ai/events/STH_caretaker.209.md) after 3 days

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`) - via option 3 "We won't sacrifice."

## Triggers (2)

Events this event fires:

- [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.205.md) (`STH_caretaker.205`) - from the event's own effects (not a specific option)
- [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.209.md) (`STH_caretaker.209`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 19.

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
- depth 19: [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.208.md) (`STH_caretaker.208`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
