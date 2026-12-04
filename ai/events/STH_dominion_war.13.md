# The Dominion Arrives

- **Type:** Event
- **ID:** `STH_dominion_war.13`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.13](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** The Dominion Arrives (text key `STH_dominion_war.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Description

Dominion warships have crossed into Cardassian space in extraordinary numbers. Their representative assures us that these forces exist only to secure our shared future. Few Cardassians believe they will ever leave willingly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "the dominion":**
  - **Pick a random owned leader:**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10000`
        - Leader flag *"weyoun7vorta"* is set
    - Remember this globally as target *"selected_dominion_leader"*

## Options (1)

1. For Cardassia.

## Option 1 of 1: For Cardassia.

Button text key: `STH_dominion_war.13.a`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_war.10`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md)
- depth 1: [`STH_dominion_war.10`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.10.md)
- depth 1: [`STH_dominion_war.11`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.11.md)
- depth 1: [`STH_dominion_war.12`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.12.md)
- depth 1: [The Alpha Quadrant Stands Together](https://www.stnewhorizons.org/ai/events/STH_dominion_war.20.md) (`STH_dominion_war.20`)
- depth 1: [In the Pale Moonlight](https://www.stnewhorizons.org/ai/events/STH_dominion_war.30.md) (`STH_dominion_war.30`)
- depth 2: [The Dominion Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_war.13.md) (`STH_dominion_war.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
