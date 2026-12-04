# The next adventure awaits

- **Type:** Event
- **ID:** `STH_caretaker.73`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.73](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.73)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The next adventure awaits (text key `STH_caretaker.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanet1` ([image](https://www.stnewhorizons.org/pictures/undine.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The ship repaired and restocked the crew eager to resume their journey home. The Captain takes their seat on the bridge, What adventure will come next.

\<Dev Team Note\> congratulations on completing the 2nd mission for the crew of the Starship Voyager/Havra/Vetar, their next adventure will be along soon.

## Options (1)

1. Plot a course for home.

## Option 1 of 1: Plot a course for home.

Button text key: `STH_caretaker.73.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.74](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) after 360 days (random delay up to 50 days)

### Triggers events

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`)

## Triggered By (2)

Events that fire this event:

- [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`) - via option 2 "Plan the detour."
- [Basics - conclusion](https://www.stnewhorizons.org/ai/events/STH_caretaker.72.md) (`STH_caretaker.72`) - via option 1 "Repair the ship."

## Triggers (1)

Events this event fires:

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 10.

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
- depth 10: [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
