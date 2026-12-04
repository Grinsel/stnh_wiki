# fircon.28

- **Type:** Event
- **ID:** `fircon.28`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.28](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.28)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Cloaking Active: **yes**

## Triggered By (1)

Events that fire this event:

- [`fircon.26`](https://www.stnewhorizons.org/ai/events/fircon.26.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`fircon.26`](https://www.stnewhorizons.org/ai/events/fircon.26.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.26`](https://www.stnewhorizons.org/ai/events/fircon.26.md)
- depth 1: [`fircon.28`](https://www.stnewhorizons.org/ai/events/fircon.28.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
