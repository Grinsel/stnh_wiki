# Security Officer's death

- **Type:** Event
- **ID:** `STH_caretaker.80`
- **Listed in:** [Events > STH_caretaker](groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.80](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Security Officer's death (text key `STH_caretaker.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genetics` ([image](https://www.stnewhorizons.org/pictures/genetics.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The Ship's doctor notes the time of death in their log, without a cure they did not stand a chance against the infection raging within. Their last words were to express the wish that the remaining crew see home once again.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_scorpion_derelect"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_caretaker.80.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.82](STH_caretaker.82.md) after 3 days

### Triggers events

- [Greetings from the Think Tank](STH_caretaker.82.md) (`STH_caretaker.82`)

## Triggered By (1)

Events that fire this event:

- [North West Passage](STH_caretaker.78.md) (`STH_caretaker.78`) - via option 3 "Let the Security Chief die."

## Triggers (1)

Events this event fires:

- [Greetings from the Think Tank](STH_caretaker.82.md) (`STH_caretaker.82`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 15.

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
- depth 11: [North West Passage](STH_caretaker.74.md) (`STH_caretaker.74`)
- depth 12: [A Derelict Ship](STH_caretaker.75.md) (`STH_caretaker.75`)
- depth 13: [A Derelict Ship](STH_caretaker.76.md) (`STH_caretaker.76`)
- depth 14: [Greetings from the Think Tank](STH_caretaker.82.md) (`STH_caretaker.82`)
- depth 15: [Security Officer's death](STH_caretaker.80.md) (`STH_caretaker.80`) <- **this event**

## Flags set by this event

`VOY_scorpion_derelect`

---

[Events index](index.md) | [All areas](../index.md)
