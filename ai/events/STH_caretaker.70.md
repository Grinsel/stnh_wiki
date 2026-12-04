# Basics - The ship is ours

- **Type:** Event
- **ID:** `STH_caretaker.70`
- **Listed in:** [Events > STH_caretaker](groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.70](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Basics - The ship is ours (text key `STH_caretaker.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The combined might of the two forces was too much for the thieves and systematically the ship was cleared, deck by deck in a professional and calculated manor seldom seen in these parts of the Delta Quadrant. Such was the success of the operation that no injuries were sustained and collateral damage to the ship itself was minimal. One could describe this as the very definition of a textbook operation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"voyaging_leader_health"* = 30

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_caretaker.70.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.72](STH_caretaker.72.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Basics - conclusion](STH_caretaker.72.md) (`STH_caretaker.72`)

## Triggered By (1)

Events that fire this event:

- [Basics - Retaking the ship](STH_caretaker.64.md) (`STH_caretaker.64`) - via option 2 "Accept help."

## Triggers (1)

Events this event fires:

- [Basics - conclusion](STH_caretaker.72.md) (`STH_caretaker.72`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](STH_caretaker.17.md)
- depth 8: [The adventure continues](STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [The next adventure awaits](STH_caretaker.73.md) (`STH_caretaker.73`)
- depth 11: [Basics - conclusion](STH_caretaker.72.md) (`STH_caretaker.72`)
- depth 12: [Basics - The ship is ours](STH_caretaker.70.md) (`STH_caretaker.70`) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
