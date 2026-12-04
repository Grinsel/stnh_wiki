# Basics - a new home

- **Type:** Event
- **ID:** `STH_caretaker.63`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.63](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.63)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Basics - a new home (text key `STH_caretaker.63.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The decision has been made, this will be our new home, a hard life awaits - but free from conflict and further battles with the species in this region. We will make this planet home and a little piece of the Alpha Quadrant here in these strange uncharted lands. The adventure may have been brief, but we will pass the story of how we ended up here down through the generations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"VOY_ship_destroyed"*
- Set global flag *"VOY_delta_marooned"*
- Set global flag *"caretaker_event_end"*

## Options (1)

1. A new home awaits.

## Option 1 of 1: A new home awaits.

Button text key: `STH_caretaker.63.a`

### Effects

- **Target "intrepidAdmiral":**
  - **Kill leader:**
    - Show Notification: **yes**

## Triggered By (1)

Events that fire this event:

- [Basics - Rescue at last](https://www.stnewhorizons.org/ai/events/STH_caretaker.62.md) (`STH_caretaker.62`) - via option 2 "We will make this planet our home."

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)
- depth 11: [Basics - conclusion](https://www.stnewhorizons.org/ai/events/STH_caretaker.72.md) (`STH_caretaker.72`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.65.md) (`STH_caretaker.65`)
- depth 13: [Basics - Retaking the ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.64.md) (`STH_caretaker.64`)
- depth 14: [Basics - Rescue at last](https://www.stnewhorizons.org/ai/events/STH_caretaker.62.md) (`STH_caretaker.62`)
- depth 15: [Basics - a new home](https://www.stnewhorizons.org/ai/events/STH_caretaker.63.md) (`STH_caretaker.63`) <- **this event**

## Flags set by this event

`caretaker_event_end`, `VOY_delta_marooned`, `VOY_ship_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
