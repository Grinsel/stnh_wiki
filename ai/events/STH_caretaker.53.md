# Marooned on a hostile planet

- **Type:** Event
- **ID:** `STH_caretaker.53`
- **Listed in:** [Events > STH_caretaker](groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.53](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Marooned on a hostile planet (text key `STH_caretaker.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_neelix` ([image](https://www.stnewhorizons.org/pictures/neelix.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Tragic news, after no sign of the officer for a number of hours a search party is sent out to investigate. All they could find of the officer was a blood stained remnant of uniform.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"delta_alien_dead"*
- Remove country flag *"delta_alien_alive"*

## Options (1)

1. Oh no!

## Option 1 of 1: Oh no!

Button text key: `STH_caretaker.53.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.55](STH_caretaker.55.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Marooned on a hostile planet](STH_caretaker.55.md) (`STH_caretaker.55`)

## Triggered By (3)

Events that fire this event:

- [Marooned on a hostile planet](STH_caretaker.47.md) (`STH_caretaker.47`) - via option 3 "Send our new alien recruit."
- [Marooned on a hostile planet](STH_caretaker.48.md) (`STH_caretaker.48`) - via option 1 "Disappointing."
- [Marooned on a hostile planet](STH_caretaker.49.md) (`STH_caretaker.49`) - via option 1 "Fantastic."

## Triggers (1)

Events this event fires:

- [Marooned on a hostile planet](STH_caretaker.55.md) (`STH_caretaker.55`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 13.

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
- depth 10: [Distress Call](STH_caretaker.41.md) (`STH_caretaker.41`)
- depth 11: [Ambush](STH_caretaker.42.md) (`STH_caretaker.42`)
- depth 12: [Marooned on a hostile planet](STH_caretaker.47.md) (`STH_caretaker.47`)
- depth 13: [Marooned on a hostile planet](STH_caretaker.53.md) (`STH_caretaker.53`) <- **this event**

## Flags set by this event

`delta_alien_dead`

---

[Events index](index.md) | [All areas](../index.md)
