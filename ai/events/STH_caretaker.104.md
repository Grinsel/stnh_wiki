# Cold Fires - The Meeting

- **Type:** Event
- **ID:** `STH_caretaker.104`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.104](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Cold Fires - The Meeting (text key `STH_caretaker.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerArray` ([image](https://www.stnewhorizons.org/pictures/caretakerArray.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Whilst it is clear that the Ocampa are far more evolved than their kin back on Ocampa V, \[intrepidAdmiral.GetName\] is certain that they are only a mouthpiece for the elusive Suspiria and that if the crew are going to make it home then only the new Caretaker could make this happen. Pleading with the representatives the crew implore the Ocampa to obtain an audience with Suspiria. At the mention of this the lead member of their guests goes very pale, 'you would want that' he says in a quiet voice, this time the Captain insists louder, very quietly the Ocampa point to the conference room table and in unison whisper ... she is here.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_ColdFire_suspiria"*

## Options (1)

1. Suspiria...

## Option 1 of 1: Suspiria...

Button text key: `STH_caretaker.104.a`

### Effects

- Trigger event [STH_caretaker.105](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) after 1 days

### Triggers events

- [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)

## Triggered By (1)

Events that fire this event:

- [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`) - via option 1 "We agree to a meeting.", option 2 "We demand an apology!", option 3 "It seems we have no choice."

## Triggers (1)

Events this event fires:

- [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`) - from option 1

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
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`) <- **this event**

## Flags set by this event

`VOY_ColdFire_suspiria`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
