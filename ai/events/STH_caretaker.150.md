# Equinox

- **Type:** Event
- **ID:** `STH_caretaker.150`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.150](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Equinox (text key `STH_caretaker.150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starfleetEquinox` ([image](https://www.stnewhorizons.org/pictures/starfleetEquinox.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Captain, our long range sensors are picking up a communication coming in on a federation channel... 'This is Captain Ransom of the Federation Starship Equinox! We're under attack! We need assistance!'

The computer is aware of the name, the USS Equinox was lost and presumed destroyed many months earlier. How did they end up in the Delta Quadrant? What are your orders Captain?

## Description variant 2 of 3

Commander, our long range sensors are picking up a communication coming in with Tal Shiar codes... 'This is Sub-Commander Charvanek of the Romulan Warbird Eisn ! We're under attack! We need assistance!' Rekar served in the imperial academy with Charvanek, which is why he knew that the sub-commander was last reported to be on a secret mission out in the far reaches of Romulan space. How did they end up in the Delta Quadrant? With no time to ponder this question, Rekar orders the helm officer to display the ships location. What are your orders?

## Description variant 3 of 3

Gul Evek, our long range sensors are picking up a communication coming in on a channel we recognise, it appears to be a Cardassian frequency... 'This is Glinn Dukain of the CDS Bestenes! We're under attack! We need assistance!' The name was instantly recognisable to Evek, as he was second cousins with Dukain and this is why he knew the vessel was reported destroyed fighting raiders along the border over eight years ago. How did they end up in the Delta Quadrant? With no time to ponder this question, Evek orders the helm officer to display the ships location. What are your orders sir?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_Equinox_started"*

## Options (2)

1. Set course, maximum warp!
2. This feels like a trap, cut communications.

## Option 1 of 2: Set course, maximum warp!

Button text key: `STH_caretaker.150.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.151](https://www.stnewhorizons.org/ai/events/STH_caretaker.151.md) after 20 days (random delay up to 5 days)
  - **The owner:**
    - Large Fixed Minerals Reward: **yes**

### Triggers events

- [Equinox - Under Attack](https://www.stnewhorizons.org/ai/events/STH_caretaker.151.md) (`STH_caretaker.151`)

## Option 2 of 2: This feels like a trap, cut communications.

Button text key: `STH_caretaker.150.b`

## Triggered By (5)

Events that fire this event:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.90.md) (`STH_caretaker.90`) - via option 1 "Refuse to help them."
- [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`) - via option 2 "Maintain current heading."
- [Cold Fires - The Next Chapter](https://www.stnewhorizons.org/ai/events/STH_caretaker.113.md) (`STH_caretaker.113`) - via option 1 "Resume our journey home."
- [The Ocampan Renaissance](https://www.stnewhorizons.org/ai/events/STH_caretaker.115.md) (`STH_caretaker.115`) - via option 1 "OK."
- [The Ocampan Renaissance](https://www.stnewhorizons.org/ai/events/STH_caretaker.116.md) (`STH_caretaker.116`) - via option 1 "OK."

## Triggers (1)

Events this event fires:

- [Equinox - Under Attack](https://www.stnewhorizons.org/ai/events/STH_caretaker.151.md) (`STH_caretaker.151`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 12.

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
- depth 12: [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`) <- **this event**

## Flags set by this event

`VOY_Equinox_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
