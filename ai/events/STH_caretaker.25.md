# STH_caretaker.25

- **Type:** Event
- **ID:** `STH_caretaker.25`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.25](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_caretaker_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **25:**
    - *Log: "STH_caretaker.1001 - Home"*
    - Trigger event [STH_caretaker.1001](https://www.stnewhorizons.org/ai/events/STH_caretaker.1001.md)
  - **25:**
    - **The owner:**
      - Set country flag *"VOY_delta_betrayal"*
    - Trigger event [STH_caretaker.1001](https://www.stnewhorizons.org/ai/events/STH_caretaker.1001.md)
    - Trigger event [STH_caretaker.1002](https://www.stnewhorizons.org/ai/events/STH_caretaker.1002.md) after 30 days
  - **50:**
    - Set country flag *"VOY_delta_betrayal"*
    - Trigger event [STH_caretaker.1000](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md)
    - Trigger event [STH_caretaker.1002](https://www.stnewhorizons.org/ai/events/STH_caretaker.1002.md) after 30 days

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`) - via option 7 "We must go home; the Array is yours."

## Triggers (3)

Events this event fires:

- [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`) - from the event's own effects (not a specific option)
- [Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1001.md) (`STH_caretaker.1001`) - from the event's own effects (not a specific option)
- [Caretaker - The Betrayal](https://www.stnewhorizons.org/ai/events/STH_caretaker.1002.md) (`STH_caretaker.1002`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.25`](https://www.stnewhorizons.org/ai/events/STH_caretaker.25.md) <- **this event**

## Flags set by this event

`VOY_delta_betrayal`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
