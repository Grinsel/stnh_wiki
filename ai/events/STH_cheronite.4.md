# STH_cheronite.4

- **Type:** Event
- **ID:** `STH_cheronite.4`
- **Listed in:** [Events > STH_cheronite](https://www.stnewhorizons.org/ai/events/groups/sth-cheronite.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.4](https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cheronite` (faction: generic, category: story, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_cheronite_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a point of interest:**
  - Id: Last Battlefield Poi.1
  - Name: Cheron Prime
  - Desc: Something terrible happened on Cheron Prime.
  - Location: Event Target:Cheronite System
  - Event Chain: Last Battlefield Chain

## Triggered By (1)

Events that fire this event:

- [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md) (`STH_cheronite.3`) - via option 1 "Dispatch an expedition."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_cheronite.2`](https://www.stnewhorizons.org/ai/events/STH_cheronite.2.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cheronite.2`](https://www.stnewhorizons.org/ai/events/STH_cheronite.2.md)
- depth 1: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md) (`STH_cheronite.3`)
- depth 2: [`STH_cheronite.4`](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `last_battlefield_chain`

- **Title:** none in the data
- **Picture:** `GFX_evt_nuclear_explosion`
- **Source file:** `STH_cheronite_event_chains.txt`
- **Other events referring to it (7):** [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md) (`STH_cheronite.3`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.5.md) (`STH_cheronite.5`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.6.md) (`STH_cheronite.6`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.8.md) (`STH_cheronite.8`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.9.md) (`STH_cheronite.9`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.10.md) (`STH_cheronite.10`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
