# STH_dominion_war.12

- **Type:** Event
- **ID:** `STH_dominion_war.12`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.12](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set
- Target "cardassian union" exists
- **Target "cardassian union":**
  - Is Dominion Member: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Sth Dominion War Prepare Cardassian Forward Base: **yes**
- **If the following is true:**
  - Target "dominion forward base system" exists
- **Then do:**
  - **Target "dominion forward base system":**
    - Dominion Ai Invasion Fleet 06: **yes**
    - Dominion Ai Invasion Fleet 07: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md)
- depth 1: [`STH_dominion_war.10`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.10.md)
- depth 1: [`STH_dominion_war.11`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.11.md)
- depth 1: [`STH_dominion_war.12`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.12.md) <- **this event**
- depth 1: [The Alpha Quadrant Stands Together](https://www.stnewhorizons.org/ai/events/STH_dominion_war.20.md) (`STH_dominion_war.20`)
- depth 1: [In the Pale Moonlight](https://www.stnewhorizons.org/ai/events/STH_dominion_war.30.md) (`STH_dominion_war.30`)
- depth 2: [The Dominion Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_war.13.md) (`STH_dominion_war.13`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
