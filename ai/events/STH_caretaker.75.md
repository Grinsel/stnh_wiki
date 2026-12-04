# A Derelict Ship

- **Type:** Event
- **ID:** `STH_caretaker.75`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.75](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.75)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** A Derelict Ship (text key `STH_caretaker.75.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_NorthwestPassage` ([image](https://www.stnewhorizons.org/pictures/NorthwestPassage.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

As the ship traverses through the North West Passages sensors pick up the signs of a derelict vessel. It appears to be one of the vessels involved in the war raging outside of the passage. The ship is unlike anything that has been seen before, scans suggest that it is almost organic in design, but that cannot be possible! The passage must be interfering with our scanners...

There appears to be a single life-sign on board with weak life signs. The First Officer suggests this could be a one-off chance to understand the conflict and maybe gain a new means of protecting the ship or getting home faster. The Security chief recommends sending a security team, whilst the scientists believe that they are best prepared to investigate .

## Options (3)

1. Send the Security Team.
2. Send the Science Team.
3. It is too risky, resume course.

## Option 1 of 3: Send the Security Team.

Button text key: `STH_caretaker.75.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.77](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) after 2 days
- **The owner:**
  - Small Plus Fixed Energy Reward: **yes**
- Set country flag *"VOY_crew_security_scorpion"*

### Triggers events

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) (`STH_caretaker.77`)

### Flags set

`VOY_crew_security_scorpion`

## Option 2 of 3: Send the Science Team.

Button text key: `STH_caretaker.75.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.77](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) after 2 days
- **Add Stored Research:**
  - Type: Engineering
  - `amount = 150`
- Set country flag *"VOY_crew_science_scorpion"*

### Triggers events

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) (`STH_caretaker.77`)

### Flags set

`VOY_crew_science_scorpion`

## Option 3 of 3: It is too risky, resume course.

Button text key: `STH_caretaker.75.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.76](https://www.stnewhorizons.org/ai/events/STH_caretaker.76.md) after 2 days
- **The owner:**
  - Large Fixed Influence Cost: **yes**

### Triggers events

- [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.76.md) (`STH_caretaker.76`)

## Triggered By (1)

Events that fire this event:

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`) - via option 1 "North West Passage."

## Triggers (2)

Events this event fires:

- [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.76.md) (`STH_caretaker.76`) - from option 3
- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) (`STH_caretaker.77`) - from option 1, option 2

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
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)
- depth 11: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`)
- depth 12: [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.75.md) (`STH_caretaker.75`) <- **this event**

## Flags set by this event

`VOY_crew_science_scorpion`, `VOY_crew_security_scorpion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
