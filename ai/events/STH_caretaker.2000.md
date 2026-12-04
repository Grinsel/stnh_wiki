# STH_caretaker.2000

- **Type:** Event
- **ID:** `STH_caretaker.2000`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.2000](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_caretaker_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Give Technology:**
  - Tech: Treats from the Delta Quadrant
  - Message: **yes**
- **If the following is true:**
  - Country flag *"seven_of_nine_alive"* is set
- **Then do:**
  - Trigger event [STH_hero_leader.44](https://www.stnewhorizons.org/ai/events/STH_hero_leader.44.md) after 10 days
- **Randomly choose one of:**
  - **15:**
    - Trigger event [STH_hero_leader.37](https://www.stnewhorizons.org/ai/events/STH_hero_leader.37.md) after 10 days
  - **15:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"VOY_crew_science_dead"* is set
    - Trigger event [STH_hero_leader.38](https://www.stnewhorizons.org/ai/events/STH_hero_leader.38.md) after 10 days
  - **15:**
    - Trigger event [STH_hero_leader.39](https://www.stnewhorizons.org/ai/events/STH_hero_leader.39.md) after 10 days
  - **15:**
    - Trigger event [STH_hero_leader.40](https://www.stnewhorizons.org/ai/events/STH_hero_leader.40.md) after 10 days
  - **15:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"recruited_voy_commander"* is set
    - Trigger event [STH_hero_leader.41](https://www.stnewhorizons.org/ai/events/STH_hero_leader.41.md) after 10 days
  - **15:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"VOY_crew_science_alien_dead"* is set
    - Trigger event [STH_hero_leader.42](https://www.stnewhorizons.org/ai/events/STH_hero_leader.42.md) after 10 days

## Triggered By (5)

Events that fire this event:

- [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.205.md) (`STH_caretaker.205`) - via option 1 "Battle Stations."
- [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) (`STH_caretaker.206`) - via option 1 "Battle Stations."
- [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.209.md) (`STH_caretaker.209`) - via option 1 "Battle Stations."
- [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.211.md) (`STH_caretaker.211`) - via option 1 "Battle Stations."
- [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`) - via its own effects (not a specific option)

## Triggers (7)

Events this event fires:

- [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.37.md) (`STH_hero_leader.37`) - from the event's own effects (not a specific option)
- [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.38.md) (`STH_hero_leader.38`) - from the event's own effects (not a specific option)
- [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.39.md) (`STH_hero_leader.39`) - from the event's own effects (not a specific option)
- [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.40.md) (`STH_hero_leader.40`) - from the event's own effects (not a specific option)
- [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.41.md) (`STH_hero_leader.41`) - from the event's own effects (not a specific option)
- [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.42.md) (`STH_hero_leader.42`) - from the event's own effects (not a specific option)
- [`STH_hero_leader.44`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.44.md) - from the event's own effects (not a specific option)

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
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
