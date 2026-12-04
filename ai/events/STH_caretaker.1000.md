# Ship Destroyed

- **Type:** Event
- **ID:** `STH_caretaker.1000`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1000](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Ship Destroyed (text key `STH_caretaker.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

All that remains of the ship is a scattered debris field and trace energy readings, it is not clear exactly destroyed the ship, but the final report will read that it was lost with all hands.

## Description variant 2 of 3

All that remains of the ship is a scattered debris field and trace energy readings, it is not clear exactly destroyed the ship, but the final report will read that it was lost with all hands.

## Description variant 3 of 3

All that remains of the ship is a scattered debris field and trace energy readings, it is not clear exactly destroyed the ship, but the final report will read that it was lost with all hands.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"VOY_ship_destroyed"*
- Set global flag *"caretaker_event_end_bad"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

## Options (3)

1. Terrible.
2. Disaster.
3. Disaster.

## Option 1 of 3: Terrible.

Button text key: `STH_caretaker.1000.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Huge Fixed Unity Cost: **yes**

## Option 2 of 3: Disaster.

Button text key: `STH_caretaker.1000.b`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set

### Effects

- Huge Fixed Unity Cost: **yes**

## Option 3 of 3: Disaster.

Button text key: `STH_caretaker.1000.b`

### Effects

- Huge Fixed Unity Cost: **yes**

## Triggered By (7)

Events that fire this event:

- [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md) - via its own effects (not a specific option)
- [`STH_caretaker.22`](https://www.stnewhorizons.org/ai/events/STH_caretaker.22.md) - via its own effects (not a specific option)
- [`STH_caretaker.24`](https://www.stnewhorizons.org/ai/events/STH_caretaker.24.md) - via its own effects (not a specific option)
- [`STH_caretaker.25`](https://www.stnewhorizons.org/ai/events/STH_caretaker.25.md) - via its own effects (not a specific option)
- [`STH_caretaker.26`](https://www.stnewhorizons.org/ai/events/STH_caretaker.26.md) - via its own effects (not a specific option)
- [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`) - via option 2 "Attack pattern Alpha! Attack!"
- [Cold Fires - The End](https://www.stnewhorizons.org/ai/events/STH_caretaker.110.md) (`STH_caretaker.110`) - via option 1 "He ASKED us to do it."

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`) <- **this event**

## Flags set by this event

`caretaker_event_end_bad`, `VOY_ship_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
