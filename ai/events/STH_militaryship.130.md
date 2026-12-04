# STH_militaryship.130

- **Type:** Event
- **ID:** `STH_militaryship.130`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.130](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.130)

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

- Is at peace
- **For any owned ship where:**
  - Ship size is **Research Station**
- Num Starbases: more than 2

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **65:**
    - Trigger event [STH_militaryship.131](https://www.stnewhorizons.org/ai/events/STH_militaryship.131.md) after 30 days (random delay up to 15 days)
  - **35:**
    - Trigger event [STH_militaryship.141](https://www.stnewhorizons.org/ai/events/STH_militaryship.141.md) after 30 days (random delay up to 15 days)

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.131.md) (`STH_militaryship.131`) - from the event's own effects (not a specific option)
- [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.141.md) (`STH_militaryship.141`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.130`](https://www.stnewhorizons.org/ai/events/STH_militaryship.130.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
