# STH_war.306

- **Type:** Event
- **ID:** `STH_war.306`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.306](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.306)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Is at peace
- Is AI-controlled
- Is independent
- Sth Dominion Arc Owner War Allowed: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Declare War:**
  - **Target:** event_target:war_target_root
  - Attacker War Goal: Wg Demilitarisation

## Triggered By (1)

Events that fire this event:

- [`STH_war.300`](https://www.stnewhorizons.org/ai/events/STH_war.300.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_war.300`](https://www.stnewhorizons.org/ai/events/STH_war.300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.300`](https://www.stnewhorizons.org/ai/events/STH_war.300.md)
- depth 1: [`STH_war.301`](https://www.stnewhorizons.org/ai/events/STH_war.301.md)
- depth 1: [`STH_war.302`](https://www.stnewhorizons.org/ai/events/STH_war.302.md)
- depth 1: [`STH_war.303`](https://www.stnewhorizons.org/ai/events/STH_war.303.md)
- depth 1: [`STH_war.304`](https://www.stnewhorizons.org/ai/events/STH_war.304.md)
- depth 1: [`STH_war.305`](https://www.stnewhorizons.org/ai/events/STH_war.305.md)
- depth 1: [`STH_war.306`](https://www.stnewhorizons.org/ai/events/STH_war.306.md) <- **this event**
- depth 1: [`STH_war.308`](https://www.stnewhorizons.org/ai/events/STH_war.308.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
