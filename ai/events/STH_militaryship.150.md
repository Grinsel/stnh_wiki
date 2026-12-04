# STH_militaryship.150

- **Type:** Event
- **ID:** `STH_militaryship.150`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.150](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_military_ship_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - Num Starbases: at least 3
  - **For any neighboring country where:**
    - Is a normal country
    - Is not an Assimilator
    - Is Infester: **no**
    - Num Starbases: more than 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **70:**
    - Trigger event [STH_militaryship.149](https://www.stnewhorizons.org/ai/events/STH_militaryship.149.md) after 5 days
  - **30:**
    - Trigger event [STH_militaryship.160](https://www.stnewhorizons.org/ai/events/STH_militaryship.160.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_militaryship.149`](https://www.stnewhorizons.org/ai/events/STH_militaryship.149.md) - from the event's own effects (not a specific option)
- [SOS received from neighbouring system](https://www.stnewhorizons.org/ai/events/STH_militaryship.160.md) (`STH_militaryship.160`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
