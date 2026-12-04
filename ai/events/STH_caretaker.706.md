# An uneasy alliance

- **Type:** Event
- **ID:** `STH_caretaker.706`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.706](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.706)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** An uneasy alliance (text key `STH_caretaker.706.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The scientific and engineering minds of Voyager, combined with the vast knowledge of the Collective soon begin to formulate a plan.

Our previous run-in with the biological aliens in the Northwest Passage has given us a potential avenue to progress, using Borg Nano-probes to attack Species 8472 at a cellular level.

The breakthrough comes at an invaluable time, as a Fluidic rift opens ahead of Voyager. It appears Species 8472 have come to end the alliance.

## Options (2)

1. Test the Weapon.
2. Run!

## Option 1 of 2: Test the Weapon.

Button text key: `STH_caretaker.706.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - **Modifier:**
        - `factor = 1000`
        - Canon Mode Activated: **yes**
      - Trigger event [STH_caretaker.709](https://www.stnewhorizons.org/ai/events/STH_caretaker.709.md) after 1 days
    - **40:**
      - Trigger event [STH_caretaker.708](https://www.stnewhorizons.org/ai/events/STH_caretaker.708.md) after 1 days

### Triggers events

- [Voyager Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.708.md) (`STH_caretaker.708`)
- [Voyager Victorious](https://www.stnewhorizons.org/ai/events/STH_caretaker.709.md) (`STH_caretaker.709`)

## Option 2 of 2: Run!

Button text key: `STH_caretaker.706.b`

### Effects

- Trigger event [STH_caretaker.707](https://www.stnewhorizons.org/ai/events/STH_caretaker.707.md) after 1 days

### Triggers events

- [Collective Fury](https://www.stnewhorizons.org/ai/events/STH_caretaker.707.md) (`STH_caretaker.707`)

## Triggered By (1)

Events that fire this event:

- [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.705.md) (`STH_caretaker.705`) - via option 3 "We offer you all our resources.", option 4 "We will assist."

## Triggers (3)

Events this event fires:

- [Collective Fury](https://www.stnewhorizons.org/ai/events/STH_caretaker.707.md) (`STH_caretaker.707`) - from option 2
- [Voyager Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.708.md) (`STH_caretaker.708`) - from option 1
- [Voyager Victorious](https://www.stnewhorizons.org/ai/events/STH_caretaker.709.md) (`STH_caretaker.709`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 20.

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
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) (`STH_caretaker.206`)
- depth 19: [Voyager Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.708.md) (`STH_caretaker.708`)
- depth 20: [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
