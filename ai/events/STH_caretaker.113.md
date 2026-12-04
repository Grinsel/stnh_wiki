# Cold Fires - The Next Chapter

- **Type:** Event
- **ID:** `STH_caretaker.113`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.113](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Cold Fires - The Next Chapter (text key `STH_caretaker.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Although she did not admit it, the Captain could sense that Suspiria was relieved that the Ocampans were not being abandoned to their fate. ''I make my way to Exosia knowing that I have finally paid our debt.''

## Description variant 2 of 2

The child shakes her head slowly, ''I am sorry I cannot grant this request, I cannot cause further destruction just to undo this wrong, however bad I feel about what has happened to you all.''

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_ColdFire_complete"*

## Options (1)

1. Resume our journey home.

## Option 1 of 1: Resume our journey home.

Button text key: `STH_caretaker.113.a`

### Effects

- Trigger event [STH_caretaker.150](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) after 200 days
- **Target "voyager ship leader":**
  - +3000 Add Experience

### Triggers events

- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`)

## Triggered By (2)

Events that fire this event:

- [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md) - via its own effects (not a specific option)
- [Cold Fires - Suspiria's Offer](https://www.stnewhorizons.org/ai/events/STH_caretaker.999.md) (`STH_caretaker.999`) - via option 3 "We ask nothing, go in peace Suspiria."

## Triggers (1)

Events this event fires:

- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 13.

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
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`)
- depth 13: [Cold Fires - The Next Chapter](https://www.stnewhorizons.org/ai/events/STH_caretaker.113.md) (`STH_caretaker.113`) <- **this event**

## Flags set by this event

`VOY_ColdFire_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
