# STH_cheronite.11

- **Type:** Event
- **ID:** `STH_cheronite.11`
- **Listed in:** [Events > STH_cheronite](https://www.stnewhorizons.org/ai/events/groups/sth-cheronite.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.11](https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cheronite` (faction: generic, category: story, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_cheronite_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"reached_cheron"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"reached_cheron"*

## Triggered By (4)

Events that fire this event:

- [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`) - via option 1 "Terrible news..."
- [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.8.md) (`STH_cheronite.8`) - via option 1 "Terrible news..."
- [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.9.md) (`STH_cheronite.9`) - via option 1 "Terrible news..."
- [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.10.md) (`STH_cheronite.10`) - via option 1 "Terrible news..."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`)
- depth 1: [`STH_cheronite.11`](https://www.stnewhorizons.org/ai/events/STH_cheronite.11.md) <- **this event**
- depth 2: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.10.md) (`STH_cheronite.10`)
- depth 2: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.8.md) (`STH_cheronite.8`)
- depth 2: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.9.md) (`STH_cheronite.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
