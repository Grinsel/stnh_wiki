# Inbound Psysic Message

- **Type:** Event
- **ID:** `STH_caretaker.702`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.702](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.702)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Inbound Psysic Message (text key `STH_caretaker.702.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `undine_room` ([image](https://www.stnewhorizons.org/pictures/undine_room.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

A message fills the screen and the minds of the crew and a single phrase is felt.

The weak will perish.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: Event Target:Undine Vanguard
- **Target "undine vanguard":**
  - Establish Communications No Message: Root
- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Remember this as target *"undine_ruler"*

## Options (3)

1. We mean you no harm.
2. What do you intend to do?
3. Helm, get us out of here.

## Option 1 of 3: We mean you no harm.

Button text key: `STH_caretaker.702.a`

### Effects

- **Response text:** Our realm has been breached and we shall clear this galaxy of the impure... The weak shall perish.
- *Dialog only - no gameplay effects*

## Option 2 of 3: What do you intend to do?

Button text key: `STH_caretaker.702.b`

### Effects

- **Response text:** We are biological perfection, our realm has been breached and now we shall cleanse this realm... The weak shall perish.
- *Dialog only - no gameplay effects*

## Option 3 of 3: Helm, get us out of here.

Button text key: `STH_caretaker.702.c`

### Effects

- Trigger event [STH_caretaker.703](https://www.stnewhorizons.org/ai/events/STH_caretaker.703.md) after 2 days

### Triggers events

- [The enemy of my enemy...](https://www.stnewhorizons.org/ai/events/STH_caretaker.703.md) (`STH_caretaker.703`)

## Triggered By (1)

Events that fire this event:

- [The Scorpion](https://www.stnewhorizons.org/ai/events/STH_caretaker.701.md) (`STH_caretaker.701`) - via option 1 "Raise Shields and arm weapons!"

## Triggers (1)

Events this event fires:

- [The enemy of my enemy...](https://www.stnewhorizons.org/ai/events/STH_caretaker.703.md) (`STH_caretaker.703`) - from option 3

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 23.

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
- depth 20: [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`)
- depth 21: [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.705.md) (`STH_caretaker.705`)
- depth 22: [The enemy of my enemy...](https://www.stnewhorizons.org/ai/events/STH_caretaker.703.md) (`STH_caretaker.703`)
- depth 23: [Inbound Psysic Message](https://www.stnewhorizons.org/ai/events/STH_caretaker.702.md) (`STH_caretaker.702`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
