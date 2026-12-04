# STH_pirate.7

- **Type:** Event
- **ID:** `STH_pirate.7`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.7](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.7)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_pirate_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Event Locked: **no**
- Remove fleet flag *"gorn_target_ship"*

## Triggered By (1)

Events that fire this event:

- [Transport under attack](https://www.stnewhorizons.org/ai/events/STH_pirate.3.md) (`STH_pirate.3`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Transport under attack](https://www.stnewhorizons.org/ai/events/STH_pirate.3.md) (`STH_pirate.3`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Transport under attack](https://www.stnewhorizons.org/ai/events/STH_pirate.3.md) (`STH_pirate.3`)
- depth 1: [Pirates Attack!](https://www.stnewhorizons.org/ai/events/STH_pirate.4.md) (`STH_pirate.4`)
- depth 1: [`STH_pirate.7`](https://www.stnewhorizons.org/ai/events/STH_pirate.7.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
