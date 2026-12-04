# The Endgame

- **Type:** Event
- **ID:** `STH_caretaker.1005`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1005](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The Endgame (text key `STH_caretaker.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerHome` ([image](https://www.stnewhorizons.org/pictures/caretakerHome.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Fireworks ring out across the Federation homeworlds - Voyager and her crew long thought dead have returned home, the debrief can wait, it is a time to celebrate! The stories they have to tell will be shared across the \[Root.Owner.GetName\] but for now, let the party begin! The crowds cheer as the starship flies past Starfleet HQ.

## Description variant 2 of 3

News has reached the senate and even the most stoic senator cannot help but raise a small smile - The Havra and her crew, long thought dead, have returned home. The inquisition can wait for tonight and even the Tal Shiar are prepared to hold on for the moment, for tonight the Empire celebrates the return of a lost bird back to the nest is worthy of a cask of Romulan Ale.

## Description variant 3 of 3

The public announcement screens across Cardassia Prime all have the same story - Gul Evek and the Vetar have returned to Cardassian space! This is a triumph for Cardassian resilience and engineering and testament to the nature of the Cardassian people. Investigations will happen in private and the tactical debrief will occur behind closed doors, but for today let the kanar flow and let the rest of the Quadrant know the Cardassian people will prevail!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_ship_Home"*
- Set country flag *"VOY_delta_betrayal"*
- Set country flag *"caretaker_event_end"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

## Options (1)

1. Set a course... for home.

## Option 1 of 1: Set a course... for home.

Button text key: `STH_caretaker.1005.a`

### Effects

- **The owner:**
  - Trigger event [STH_caretaker.1006](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) after 2 days
- **The owner:**
  - Gain Energy Credits +5000, Minerals +5000

### Triggers events

- [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)

## Triggered By (4)

Events that fire this event:

- [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`) - via option 1 "Home."
- [Nucleogenic Aliens Defeated](https://www.stnewhorizons.org/ai/events/STH_caretaker.157.md) (`STH_caretaker.157`) - via option 1 "Head home."
- [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.212.md) (`STH_caretaker.212`) - via option 1 "Time to welcome home our voyagers."
- [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.214.md) (`STH_caretaker.214`) - via option 1 "Time to welcome home our voyagers."

## Triggers (1)

Events this event fires:

- [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`) - from option 1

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
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`) <- **this event**

## Flags set by this event

`caretaker_event_end`, `VOY_delta_betrayal`, `VOY_ship_Home`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
