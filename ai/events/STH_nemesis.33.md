# STH_nemesis.33

- **Type:** Event
- **ID:** `STH_nemesis.33`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.33](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_nemesis_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is AI-controlled
  - **For any neighboring country where:**
    - Is AI-controlled
- **Then do:**
  - Trigger event [STH_nemesis.34](https://www.stnewhorizons.org/ai/events/STH_nemesis.34.md) after 1 days
- **If the following is true:**
  - Is player-controlled
  - **For any neighboring country where:**
    - Is AI-controlled
- **Then do:**
  - Trigger event [STH_nemesis.100](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [The Reman's Revenge](https://www.stnewhorizons.org/ai/events/STH_nemesis.32.md) (`STH_nemesis.32`) - via option 1 "What is the meaning of this..."

## Triggers (2)

Events this event fires:

- [`STH_nemesis.34`](https://www.stnewhorizons.org/ai/events/STH_nemesis.34.md) - from the event's own effects (not a specific option)
- [Reman's battle for indepance](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) (`STH_nemesis.100`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [Time to end the Reman threat](https://www.stnewhorizons.org/ai/events/STH_nemesis.21.md) (`STH_nemesis.21`)
- depth 6: [`STH_nemesis.22`](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md)
- depth 7: [Reman's battle for indepance](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) (`STH_nemesis.100`)
- depth 8: [`STH_nemesis.33`](https://www.stnewhorizons.org/ai/events/STH_nemesis.33.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
