# Cold Fires - The Ocampa

- **Type:** Event
- **ID:** `STH_caretaker.103`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.103](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Cold Fires - The Ocampa (text key `STH_caretaker.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Welcome, \[Root.GetName\] we apologise for the attack, but there are many species after the power that lies within this station. We are the Ocampa and we journed here with our Caretaker, Suspiria many generations ago. Our Caretaker has allowed us to evolved beyond the kin we left behind and now we speak for her in all matters. We recognise that you were brought here against your will wish to meet with you so that we can seek to explain to our beloved Suspiria what has become of her mate and companion.

## Options (3)

1. We agree to a meeting.
2. We demand an apology!
3. It seems we have no choice.

## Option 1 of 3: We agree to a meeting.

Button text key: `STH_caretaker.103.a`

### Effects

- Set country flag *"VOY_ColdFire_accept"*
- Trigger event [STH_caretaker.104](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) after 2 days (random delay up to 1 days)

### Triggers events

- [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)

### Flags set

`VOY_ColdFire_accept`

## Option 2 of 3: We demand an apology!

Button text key: `STH_caretaker.103.b`

### Effects

- Set country flag *"VOY_ColdFire_demand"*
- Trigger event [STH_caretaker.104](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) after 2 days (random delay up to 1 days)

### Triggers events

- [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)

### Flags set

`VOY_ColdFire_demand`

## Option 3 of 3: It seems we have no choice.

Button text key: `STH_caretaker.103.c`

### Effects

- Set country flag *"VOY_ColdFire_reluctant"*
- Trigger event [STH_caretaker.104](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) after 2 days (random delay up to 1 days)

### Triggers events

- [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)

### Flags set

`VOY_ColdFire_reluctant`

## Triggered By (1)

Events that fire this event:

- [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`) - via option 1 "Retreat to a safe distance."

## Triggers (1)

Events this event fires:

- [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`) - from option 1, option 2, option 3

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
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`) <- **this event**

## Flags set by this event

`VOY_ColdFire_accept`, `VOY_ColdFire_demand`, `VOY_ColdFire_reluctant`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
