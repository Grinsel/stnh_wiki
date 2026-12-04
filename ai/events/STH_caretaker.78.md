# North West Passage

- **Type:** Event
- **ID:** `STH_caretaker.78`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.78](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.78)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** North West Passage (text key `STH_caretaker.78.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineBorg1` ([image](https://www.stnewhorizons.org/pictures/undineBorg1.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As the ship moves away from the alien vessel, in sickbay the ship's doctor examines the stricken officer, who appears to be in the process of being consumed alive by whatever the alien contaminant is. The doctor believes that he can save the crewman, but it will take time and resources to complete, but the dying science officer has little of either.

Luckily the Science Officers scanner managed to pick up a few vital details - This 'Species' is a tripedal species who do not possess vocal cords, however do possess eyes which serve as their sensory organs. They appear to be telepathic which they use to great effect in scanning the minds of other races, vitally they possess a near flawless immune system that attacks and destroys any form of 'infection'; both biological and technological.

## Description variant 2 of 2

As the ship moves away from the alien vessel, in sickbay the ship's doctor examines the security officer, who appears to be in the process of being consumed alive by whatever the alien contaminant is. The doctor believes that he can save the crewman, but it will take time and resources to complete, but the dying woman has little of either.

Luckily the Security Officers tactical assessment picked up a few vital details - This 'Species' is a tripedal species and appear capable of surviving in the vacuum of space without any form of protection; which suggests that they do not respire as humanoids do, the appear to process far superior strength and reflexes, beyond that of anything encountered the Alpha Quadrant.

## Options (3)

1. Investigate the cure.
2. Let the Science Officer die.
3. Let the Security Chief die.

## Option 1 of 3: Investigate the cure.

Button text key: `STH_caretaker.78.a`

### Effects

- **Enable special project:**
  - Name: The Weak Will Perish.
  - Location: Root.Capital Scope
  - Owner: Root
- **The owner:**
  - Small Fixed Minerals Cost: **yes**
- Set country flag *"VOY_crew_security_scorpion"*

### Flags set

`VOY_crew_security_scorpion`

## Option 2 of 3: Let the Science Officer die.

Button text key: `STH_caretaker.78.b`

### Shows if

The option is only shown if:

- Country flag *"VOY_crew_science_scorpion"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.79](https://www.stnewhorizons.org/ai/events/STH_caretaker.79.md) after 5 days
- Set country flag *"VOY_crew_science_dead"*

### Triggers events

- [Science Officer's death](https://www.stnewhorizons.org/ai/events/STH_caretaker.79.md) (`STH_caretaker.79`)

### Flags set

`VOY_crew_science_dead`

## Option 3 of 3: Let the Security Chief die.

Button text key: `STH_caretaker.78.c`

### Shows if

The option is only shown if:

- Country flag *"VOY_crew_security_scorpion"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.80](https://www.stnewhorizons.org/ai/events/STH_caretaker.80.md) after 5 days
- Set country flag *"VOY_crew_security_dead"*

### Triggers events

- [Security Officer's death](https://www.stnewhorizons.org/ai/events/STH_caretaker.80.md) (`STH_caretaker.80`)

### Flags set

`VOY_crew_security_dead`

## Triggered By (1)

Events that fire this event:

- [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) (`STH_caretaker.77`) - via option 1 "Beam the away team back."

## Triggers (2)

Events this event fires:

- [Science Officer's death](https://www.stnewhorizons.org/ai/events/STH_caretaker.79.md) (`STH_caretaker.79`) - from option 2
- [Security Officer's death](https://www.stnewhorizons.org/ai/events/STH_caretaker.80.md) (`STH_caretaker.80`) - from option 3

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 14.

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
- depth 13: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) (`STH_caretaker.77`)
- depth 14: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.78.md) (`STH_caretaker.78`) <- **this event**

## Flags set by this event

`VOY_crew_science_dead`, `VOY_crew_security_dead`, `VOY_crew_security_scorpion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
