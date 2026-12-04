# Equinox - Righting a Wrong

- **Type:** Event
- **ID:** `STH_caretaker.155`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.155](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.155)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Equinox - Righting a Wrong (text key `STH_caretaker.155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The Captain knew in their heart that the offer could not be accepted, it goes against everything they stand for and looking at the ship makes them feel sick and furious. Ordering security to apprehend the officers from the other ship, however they were too quick managing to beam back to their ship. The vessel powers up its weapons and opens fire, desperate to avoid opening fire \[intrepidAdmiral.GetName\] pleads for them to surrender, but they do not listen. Firing a barrage of weapons fire leaving no choice but for the ship to defend itself, unfortunately the smaller ship had suffered too much damage and in a blinding flash of light its core breached and the ship explodes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_Equinox_complete"*

## Options (1)

1. A tragic situation - resume the journey home.

## Option 1 of 1: A tragic situation - resume the journey home.

Button text key: `STH_caretaker.155.a`

## Triggered By (2)

Events that fire this event:

- [Equinox - A Moral Decision](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) (`STH_caretaker.152`) - via option 3 "We cannot abandon our morals."
- [Equinox - Dissent](https://www.stnewhorizons.org/ai/events/STH_caretaker.153.md) (`STH_caretaker.153`) - via option 2 "I cannot do this."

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
- depth 15: [Equinox - Righting a Wrong](https://www.stnewhorizons.org/ai/events/STH_caretaker.155.md) (`STH_caretaker.155`) <- **this event**

## Flags set by this event

`VOY_Equinox_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
