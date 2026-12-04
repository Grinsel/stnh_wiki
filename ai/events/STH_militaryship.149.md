# STH_militaryship.149

- **Type:** Event
- **ID:** `STH_militaryship.149`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.149](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.149)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_military_ship_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **25:**
    - Trigger event [STH_militaryship.151](https://www.stnewhorizons.org/ai/events/STH_militaryship.151.md) after 5 days
  - **30:**
    - Trigger event [STH_militaryship.156](https://www.stnewhorizons.org/ai/events/STH_militaryship.156.md) after 5 days
  - **25:**
    - Trigger event [STH_militaryship.157](https://www.stnewhorizons.org/ai/events/STH_militaryship.157.md) after 5 days
  - **20:**
    - Trigger event [STH_militaryship.158](https://www.stnewhorizons.org/ai/events/STH_militaryship.158.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Station SOS call](https://www.stnewhorizons.org/ai/events/STH_militaryship.151.md) (`STH_militaryship.151`) - from the event's own effects (not a specific option)
- [Station requesting additional supplies](https://www.stnewhorizons.org/ai/events/STH_militaryship.156.md) (`STH_militaryship.156`) - from the event's own effects (not a specific option)
- [Station SOS call](https://www.stnewhorizons.org/ai/events/STH_militaryship.157.md) (`STH_militaryship.157`) - from the event's own effects (not a specific option)
- [Station SOS call](https://www.stnewhorizons.org/ai/events/STH_militaryship.158.md) (`STH_militaryship.158`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md)
- depth 2: [`STH_militaryship.149`](https://www.stnewhorizons.org/ai/events/STH_militaryship.149.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
