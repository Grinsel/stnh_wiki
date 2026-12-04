# Ship destroyed by the Nexus

- **Type:** Event
- **ID:** `STH_galactic_features.3004`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3004](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Ship destroyed by the Nexus (text key `STH_galactic_features.3004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Proximity to the Nexus was always going to be dangerous, and so it proved to be for the \[nexus_ship.GetName\] a stray band of energy was attracted by the \[nexus_ship.GetName\]'s warp core and the ship was destroyed with all hands.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nexus_ship"* is set
  - Remember this as target *"nexus_ship"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set country flag *"leader_lost_to_nexus"*
- Set country flag *"sth_generations_event_p2"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nexus_leader"* is set
  - Remember this globally as target *"leader_stuck_in_nexus"*
  - Exile leader as: leader_stuck_in_nexus
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nexus_ship"* is set
  - Destroy Ship: This

### Flags set

`leader_lost_to_nexus`, `sth_generations_event_p2`

## Triggered By (1)

Events that fire this event:

- [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`) - via option 1 "Attempt a rescue.", option 2 "Study the Nexus and leave the ships."

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`)
- depth 1: [Transports destroyed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) (`STH_galactic_features.3002`)
- depth 1: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`) <- **this event**
- depth 1: [Research gained](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) (`STH_galactic_features.3005`)
- depth 1: [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`)
- depth 2: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- depth 2: [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)
- depth 2: [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`)
- depth 2: [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`)
- depth 3: [Leaving the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3009.md) (`STH_galactic_features.3009`)
- depth 3: [\[lost_leader.GetName\] lost to the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3010.md) (`STH_galactic_features.3010`)
- depth 3: [Ship damaged within the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3011.md) (`STH_galactic_features.3011`)

## Flags set by this event

`leader_lost_to_nexus`, `sth_generations_event_p2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
