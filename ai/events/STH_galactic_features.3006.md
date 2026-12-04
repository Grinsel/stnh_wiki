# Entering the Nexus

- **Type:** Event
- **ID:** `STH_galactic_features.3006`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3006](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Entering the Nexus (text key `STH_galactic_features.3006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus_ships` ([image](https://www.stnewhorizons.org/pictures/nexus_ships.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The crew of the \[nexus_ship.GetName\] were able to traverse the outer layers of the Nexus with skill and safely approach the stranded El-Aurian vessels. A quick scan reveals that there hulls are in a dangerous state and all aboard appear to be in a strange state of flux.

The crew offer a number of solutions, move the ship closer to the stricken ships at risk to all aboard the \[nexus_ship.GetName\] or attempt a long distance transport.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nexus_ship"* is set
  - Remember this as target *"nexus_ship"*

## Options (2)

1. Move deeper into the Nexus.
2. Use the Transporter.

## Option 1 of 2: Move deeper into the Nexus.

Button text key: `STH_galactic_features.3006.a`

### Effects

- Set country flag *"nexus_into_nexus"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_galactic_features.3012](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md)
    - **5:**
      - Trigger event [STH_galactic_features.3007](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md)

### Triggers events

- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`)

### Flags set

`nexus_into_nexus`

## Option 2 of 2: Use the Transporter.

Button text key: `STH_galactic_features.3006.b`

### Effects

- Set country flag *"nexus_transporter_1"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **94:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_galactic_features.3013](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md)
    - **5:**
      - Trigger event [STH_galactic_features.3008](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md)
    - **1:**
      - Trigger event [STH_galactic_features.3007](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md)

### Triggers events

- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)
- [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`)

### Flags set

`nexus_transporter_1`

## Triggered By (1)

Events that fire this event:

- [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`) - via option 1 "Attempt a rescue."

## Triggers (4)

Events this event fires:

- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`) - from option 1, option 2
- [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`) - from option 2
- [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`) - from option 1
- [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`) - from option 2

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`)
- depth 1: [Transports destroyed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) (`STH_galactic_features.3002`)
- depth 1: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`)
- depth 1: [Research gained](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) (`STH_galactic_features.3005`)
- depth 1: [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`) <- **this event**
- depth 2: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- depth 2: [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)
- depth 2: [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`)
- depth 2: [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`)
- depth 3: [Leaving the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3009.md) (`STH_galactic_features.3009`)
- depth 3: [\[lost_leader.GetName\] lost to the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3010.md) (`STH_galactic_features.3010`)
- depth 3: [Ship damaged within the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3011.md) (`STH_galactic_features.3011`)

## Flags set by this event

`nexus_into_nexus`, `nexus_transporter_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
