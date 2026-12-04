# STH_dominion_war.15

- **Type:** Event
- **ID:** `STH_dominion_war.15`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.15](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.15)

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
- Global flag *"sth_dominion_war_in_progress"* is set
- Target "cardassian union" exists
- **Target "cardassian union":**
  - Is Dominion Member: **yes**
  - **Any Situation:**
    - Is Situation Type: The Cost of Dominion Membership

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "cardassian union":**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: The Cost of Dominion Membership
    - -15 Add Situation Progress

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_war.14`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.14.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_dominion_war.14`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.14.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_war.14`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.14.md)
- depth 1: [`STH_dominion_war.15`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.15.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
