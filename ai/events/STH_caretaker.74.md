# North West Passage

- **Type:** Event
- **ID:** `STH_caretaker.74`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.74](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.74)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** North West Passage (text key `STH_caretaker.74.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_NorthwestPassage` ([image](https://www.stnewhorizons.org/pictures/NorthwestPassage.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Captains Log: A year has passed since the crew retook their ship and whilst their journey has not been an easy one, it has been filled with more positives than negatives. Many new discoveries and first contacts have been made in the last year than in \[Root.Owner.GetSpeciesName\] history, bonds have been forged and tested in multiple scenarios and the crew has become an efficient and effective force.

However, this peace is unlikely to last, we have travelled into a region of space that is contested by an ongoing war between two powerful sides - one in which we would be vastly outmatched. Our astrometric department has identified a corridor of space that appears free of conflict, which has been dubbed the North West Passage.

The options are clear risk the passage or add nearly 3 months onto the journey and travel around this sector.

## Options (2)

1. North West Passage.
2. Take the detour.

## Option 1 of 2: North West Passage.

Button text key: `STH_caretaker.74.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.75](https://www.stnewhorizons.org/ai/events/STH_caretaker.75.md) after 15 days (random delay up to 7 days)

### Triggers events

- [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.75.md) (`STH_caretaker.75`)

## Option 2 of 2: Take the detour.

Button text key: `STH_caretaker.74.b`

### Effects

- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set OR Country flag *"cardassian_union"* is set
- **Then do:**
  - ***Behind the scenes:***
    - Trigger event [STH_caretaker.100](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) after 90 days (random delay up to 10 days)

### Triggers events

- [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)

## Triggered By (1)

Events that fire this event:

- [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`) - via option 1 "Plot a course for home."

## Triggers (2)

Events this event fires:

- [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.75.md) (`STH_caretaker.75`) - from option 1
- [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`) - from option 2

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 11.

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
- depth 11: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
