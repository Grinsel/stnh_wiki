# Basics - Rescue at last

- **Type:** Event
- **ID:** `STH_caretaker.62`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.62](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Basics - Rescue at last (text key `STH_caretaker.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Just as rescue looks more and more unlikely one of the scouts spots a ship landing on the horizon. The crew are contacted by one of the species local to this area who saw the attack on the ship and having been hounded by the more aggressive species in this region for years have opted to fight back with the help of the crew from the Alpha Quadrant.

The Alien captain suggests that they have been living in fear for many generations and believe now is the time to strike back, the captain asks whether his crew can join in the retaking of the ship, the captain asks for more time to make the decision. The crew are tired and could make a home on this hostile world - the crew will have a hard life, but it would end the confrontation. A decision must be made.

## Options (2)

1. Let's take back our ship!
2. We will make this planet our home.

## Option 1 of 2: Let's take back our ship!

Button text key: `STH_caretaker.62.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.64](https://www.stnewhorizons.org/ai/events/STH_caretaker.64.md) after 5 days (random delay up to 7 days)

### Triggers events

- [Basics - Retaking the ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.64.md) (`STH_caretaker.64`)

## Option 2 of 2: We will make this planet our home.

Button text key: `STH_caretaker.62.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.63](https://www.stnewhorizons.org/ai/events/STH_caretaker.63.md) after 2 days (random delay up to 7 days)

### Triggers events

- [Basics - a new home](https://www.stnewhorizons.org/ai/events/STH_caretaker.63.md) (`STH_caretaker.63`)

## Triggered By (3)

Events that fire this event:

- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.59.md) (`STH_caretaker.59`) - via option 1 "OK."
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.60.md) (`STH_caretaker.60`) - via option 1 "OK."
- [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.61.md) (`STH_caretaker.61`) - via option 1 "OK."

## Triggers (2)

Events this event fires:

- [Basics - a new home](https://www.stnewhorizons.org/ai/events/STH_caretaker.63.md) (`STH_caretaker.63`) - from option 2
- [Basics - Retaking the ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.64.md) (`STH_caretaker.64`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 14.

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
- depth 14: [Basics - Rescue at last](https://www.stnewhorizons.org/ai/events/STH_caretaker.62.md) (`STH_caretaker.62`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
