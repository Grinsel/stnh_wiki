# Equinox - Dissent

- **Type:** Event
- **ID:** `STH_caretaker.153`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.153](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.153)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Equinox - Dissent (text key `STH_caretaker.153.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

\[intrepidAdmiral.GetName\] I cannot let you do this and I will not help integrate the technology. I have other members of the crew who feel the same way. You will have to kill me, sir reconsider your decision.

## Options (2)

1. Security hand me a phaser.
2. I cannot do this.

## Option 1 of 2: Security hand me a phaser.

Button text key: `STH_caretaker.153.a`

### Effects

- Trigger event [STH_caretaker.154](https://www.stnewhorizons.org/ai/events/STH_caretaker.154.md) after 60 days
- Set country flag *"VOY_crew_science_dead"*

### Triggers events

- [Equinox - Home, the Bad Way](https://www.stnewhorizons.org/ai/events/STH_caretaker.154.md) (`STH_caretaker.154`)

### Flags set

`VOY_crew_science_dead`

## Option 2 of 2: I cannot do this.

Button text key: `STH_caretaker.153.b`

### Effects

- Trigger event [STH_caretaker.155](https://www.stnewhorizons.org/ai/events/STH_caretaker.155.md) after 2 days

### Triggers events

- [Equinox - Righting a Wrong](https://www.stnewhorizons.org/ai/events/STH_caretaker.155.md) (`STH_caretaker.155`)

## Triggered By (1)

Events that fire this event:

- [Equinox - A Moral Decision](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) (`STH_caretaker.152`) - via option 1 "Our priority is returning home."

## Triggers (2)

Events this event fires:

- [Equinox - Home, the Bad Way](https://www.stnewhorizons.org/ai/events/STH_caretaker.154.md) (`STH_caretaker.154`) - from option 1
- [Equinox - Righting a Wrong](https://www.stnewhorizons.org/ai/events/STH_caretaker.155.md) (`STH_caretaker.155`) - from option 2

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 15.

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
- depth 13: [Equinox - Under Attack](https://www.stnewhorizons.org/ai/events/STH_caretaker.151.md) (`STH_caretaker.151`)
- depth 14: [Equinox - A Moral Decision](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) (`STH_caretaker.152`)
- depth 15: [Equinox - Dissent](https://www.stnewhorizons.org/ai/events/STH_caretaker.153.md) (`STH_caretaker.153`) <- **this event**

## Flags set by this event

`VOY_crew_science_dead`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
