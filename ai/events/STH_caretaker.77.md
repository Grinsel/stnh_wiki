# North West Passage

- **Type:** Event
- **ID:** `STH_caretaker.77`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.77](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.77)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** North West Passage (text key `STH_caretaker.77.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_NorthwestPassage` ([image](https://www.stnewhorizons.org/pictures/NorthwestPassage.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The away team beam into a dimly lit corridor, the interior of the vessel appears to be badly damaged, yet there are signs that it is begins to heal itself. The ship appears to be unlike anything that the away team has encountered before, a strange organic compound pulses through conduits above the away teams head and the ship almost appears to be alive.

Following the corridor deeper into the interior of the vessel in search of the life-sign the Away team come across further signs of conflict, the remains of humanoid bodies are piled in the centre of an open room, organic and synthetic components stacked together in an almost ritualistic manner. Suddenly the scanners pick up movement and a large alien bursts into the room, eyes full of malice and hostility, in one swift motion it swipes a long arm at the closest officer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_scorpion_derelect"*

## Options (1)

1. Beam the away team back.

## Option 1 of 1: Beam the away team back.

Button text key: `STH_caretaker.77.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.78](https://www.stnewhorizons.org/ai/events/STH_caretaker.78.md)

### Triggers events

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.78.md) (`STH_caretaker.78`)

## Triggered By (1)

Events that fire this event:

- [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.75.md) (`STH_caretaker.75`) - via option 1 "Send the Security Team.", option 2 "Send the Science Team."

## Triggers (1)

Events this event fires:

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.78.md) (`STH_caretaker.78`) - from option 1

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
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)
- depth 11: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`)
- depth 12: [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.75.md) (`STH_caretaker.75`)
- depth 13: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) (`STH_caretaker.77`) <- **this event**

## Flags set by this event

`VOY_scorpion_derelect`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
