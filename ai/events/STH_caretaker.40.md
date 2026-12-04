# Basics

- **Type:** Event
- **ID:** `STH_caretaker.40`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.40](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Basics (text key `STH_caretaker.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_voyagerWarp` ([image](https://www.stnewhorizons.org/pictures/voyagerWarp.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The Starship Voyager's first few months in this new land have been dangerous, for every new lifeform and anomaly to investigate there have been hostile species, eager to get their hands or claws on Federation technology. Thanks to Federation ingenuity the ship and crew remain intact and as determined as ever to return home.

The next few months will take the ship through a particularly hostile area of space, caution must be in place, but the Captain maintains that Voyager will keep up the proud Starfleet traditions and ideals. Maintaining the current course will be risky, but changing course will add years to the return home.

## Description variant 2 of 3

The Havra's first few months in this new land have been dangerous, for every new lifeform and anomaly to investigate there have been hostile species, eager to get their hands or claws on all that makes the empire powerful. The determination of the loyal subjects of the empire remains intact and resolved to return home.

The next few months will take the ship through a particularly hostile area of space, caution must be in place, but the Commander will ensure that all that makes the Romulan naval proud will continue, even in these strange lands. Reports confirm that maintaining the current course will be risky, but changing course will add years to the return home.

## Description variant 3 of 3

This area of space is harsh and hostile, but nothing that any Cardassian cant handle, the races in this space are primitive in comparison, but in enough numbers pose a risk to the safety of the Vetar. The next few months will take the ship through a particularly hostile area of space, caution must be in place, but Gul Evek is determined that the proud traditions of the Cardassian people will endure.

Reports confirm that maintaining the current course will be risky, but changing course will add years to the return home.

## Options (2)

1. Maintain course and heading.
2. Plan the detour.

## Option 1 of 2: Maintain course and heading.

Button text key: `STH_caretaker.40.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.41](https://www.stnewhorizons.org/ai/events/STH_caretaker.41.md) after 2 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_caretaker.41.md) (`STH_caretaker.41`)

## Option 2 of 2: Plan the detour.

Button text key: `STH_caretaker.40.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.73](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) after 150 days

### Triggers events

- [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)

## Triggered By (1)

Events that fire this event:

- [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`) - via option 2 "We will do our duty.", option 3 "We will do our duty."

## Triggers (2)

Events this event fires:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_caretaker.41.md) (`STH_caretaker.41`) - from option 1
- [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`) - from option 2

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 9.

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
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
