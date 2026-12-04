# Energy ribbon in space

- **Type:** Event
- **ID:** `STH_galactic_features.3015`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3015](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Energy ribbon in space (text key `STH_galactic_features.3015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nexus_ships` ([image](https://www.stnewhorizons.org/pictures/nexus_ships.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Upon arriviing at the scene, the \[nexus_ship.GetName\] came across an unusal sight. A giant ribbon in space travelling across the sector.

Within the ribbon, dubbed the Nexus, two small transport ships appear to be stuck and adrift, their hulls dangerously close to collapsing.

## Trigger Conditions

The event can only fire if:

- Country flag *"nexus_generations_country"* is set

## Options (3)

1. Attempt a rescue.
2. Study the Nexus and leave the ships.
3. Leave them to fend for themselves.

## Option 1 of 3: Attempt a rescue.

Button text key: `STH_galactic_features.3015.a`

### Effects

- Small Fixed Influence Reward: **yes**
- **Randomly choose one of:**
  - **80:**
    - **Modifier:**
      - `factor = 1000`
      - Global flag *"STH_canon_mode_on"* is set
    - Trigger event [STH_galactic_features.3006](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) after 1 days
  - **20:**
    - Trigger event [STH_galactic_features.3004](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) after 1 days

### Triggers events

- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`)
- [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`)

## Option 2 of 3: Study the Nexus and leave the ships.

Button text key: `STH_galactic_features.3015.b`

### Effects

- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **1:**
      - Trigger event [STH_galactic_features.3004](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) after 2 days
    - **5:**
      - **Modifier:**
        - `factor = 1.2`
        - **For any owned leader where:**
          - Leader flag *"nexus_leader"* is set
          - Is Hero: **yes**
      - Trigger event [STH_galactic_features.3005](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) after 2 days

### Triggers events

- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`)
- [Research gained](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) (`STH_galactic_features.3005`)

## Option 3 of 3: Leave them to fend for themselves.

Button text key: `STH_galactic_features.3015.c`

### Effects

- **If the following is true:**
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Fanatic Genocidal** ethic
    - Has **Genocidal** ethic
    - Has **Authoritarian** ethic
    - Has **Fanatic Authoritarian** ethic
- **Then do:**
  - Small Fixed Influence Cost: **yes**
- Trigger event [STH_galactic_features.3002](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) after 2 days

### Triggers events

- [Transports destroyed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) (`STH_galactic_features.3002`)

## Triggers (4)

Events this event fires:

- [Transports destroyed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) (`STH_galactic_features.3002`) - from option 3
- [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`) - from option 1, option 2
- [Research gained](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) (`STH_galactic_features.3005`) - from option 2
- [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Energy ribbon in space](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3015.md) (`STH_galactic_features.3015`) <- **this event**
- depth 1: [Transports destroyed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3002.md) (`STH_galactic_features.3002`)
- depth 1: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3004.md) (`STH_galactic_features.3004`)
- depth 1: [Research gained](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3005.md) (`STH_galactic_features.3005`)
- depth 1: [Entering the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3006.md) (`STH_galactic_features.3006`)
- depth 2: [Ship destroyed by the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3007.md) (`STH_galactic_features.3007`)
- depth 2: [El-Aurians Rescued](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3008.md) (`STH_galactic_features.3008`)
- depth 2: [Into the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3012.md) (`STH_galactic_features.3012`)
- depth 2: [Rescue attempt failed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3013.md) (`STH_galactic_features.3013`)
- depth 3: [Leaving the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3009.md) (`STH_galactic_features.3009`)
- depth 3: [\[lost_leader.GetName\] lost to the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3010.md) (`STH_galactic_features.3010`)
- depth 3: [Ship damaged within the Nexus](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3011.md) (`STH_galactic_features.3011`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
