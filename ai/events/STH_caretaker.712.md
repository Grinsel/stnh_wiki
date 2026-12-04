# A single Drone Survives

- **Type:** Event
- **ID:** `STH_caretaker.712`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.712](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.712)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** A single Drone Survives (text key `STH_caretaker.712.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgBattle2` ([image](https://www.stnewhorizons.org/pictures/borgBattle2.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

As the Cargo Bay doors open sucking the air from the room pulling the drones from their attempt to break through the door locks.

The security teams enter the room to find a single drone remaining, Seven of Nine. Separated from the Collective and alone, the crew commits to helping her restore her lost humanity.

Voyager departs the area with a weapon capable of defeating Species 8472, but is now firmly a target in the many eyes of the Borg Collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"borg_seven_of_nine"* is set
    - Remember this as target *"borg_seven_of_nine"*

## Options (1)

1. Free her from the Collective.

## Option 1 of 1: Free her from the Collective.

Button text key: `STH_caretaker.712.a`

### Effects

- Trigger event [STH_caretaker.713](https://www.stnewhorizons.org/ai/events/STH_caretaker.713.md) after 1 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_borg_collective"* is set
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"borg_seven_of_nine"* is set
      - **Kill leader:**
        - Show Notification: **yes**
    - Apply opinion modifier *"opinion_borg_target"* towards Target "united federation of planets"

### Triggers events

- [Seven of Nine](https://www.stnewhorizons.org/ai/events/STH_caretaker.713.md) (`STH_caretaker.713`)

## Triggered By (1)

Events that fire this event:

- [Borg Betrayal](https://www.stnewhorizons.org/ai/events/STH_caretaker.710.md) (`STH_caretaker.710`) - via option 3 "Fight the Borg."

## Triggers (1)

Events this event fires:

- [Seven of Nine](https://www.stnewhorizons.org/ai/events/STH_caretaker.713.md) (`STH_caretaker.713`) - from option 1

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
- depth 21: [Voyager Victorious](https://www.stnewhorizons.org/ai/events/STH_caretaker.709.md) (`STH_caretaker.709`)
- depth 22: [Borg Betrayal](https://www.stnewhorizons.org/ai/events/STH_caretaker.710.md) (`STH_caretaker.710`)
- depth 23: [A single Drone Survives](https://www.stnewhorizons.org/ai/events/STH_caretaker.712.md) (`STH_caretaker.712`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
