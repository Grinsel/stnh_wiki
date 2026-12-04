# Tribbles on the loose!

- **Type:** Event
- **ID:** `STH_tribbles.7`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.7](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** Tribbles on the loose! (text key `STH_tribbles.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_tribbleShip` ([image](https://www.stnewhorizons.org/pictures/shipTribbles.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

Captain! It appears that one of our crew members had a moment of madness and brought a single Tribble back aboard the \[tribble_ship.GetName\] and now the ship is over run by the little demons.

Crew members are desperately pulling Tribbles out of the replicators, the warp core matrix and even the waste services. It won't be long before the whole ship has been tribbled!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- +0.25 Reduce Hp Percent
- Remember this as target *"tribble_ship"*

## Options (2)

1. Actively remove the Tribbles.
2. Wait the situation out.

## Option 1 of 2: Actively remove the Tribbles.

Button text key: `STH_tribbles.7.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Influence: Amount: at least 150

### Effects

- **The owner:**
  - Large Fixed Influence Cost: **yes**
- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_tribbles.12](https://www.stnewhorizons.org/ai/events/STH_tribbles.12.md) after 1 days
  - **30:**
    - Trigger event [STH_tribbles.8](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) after 1 days
  - **19:**
    - Trigger event [STH_tribbles.11](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) after 1 days
  - **1:**
    - Trigger event [STH_tribbles.10](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) after 1 days

### Triggers events

- [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`)
- [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`)
- [Ship damaged](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) (`STH_tribbles.11`)
- [A Tribble free zone](https://www.stnewhorizons.org/ai/events/STH_tribbles.12.md) (`STH_tribbles.12`)

## Option 2 of 2: Wait the situation out.

Button text key: `STH_tribbles.7.b`

### Effects

- Apply modifier **"Tribbles on the ship"** for 90 days
- **Randomly choose one of:**
  - **60:**
  - **10:**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Gain trait: **Tribble Companion**
  - **10:**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Gain trait: **The Evil Tribble**
  - **20:**
    - Trigger event [STH_tribbles.11](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) after 1 days
  - **5:**
    - Trigger event [STH_tribbles.10](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) after 1 days

### Triggers events

- [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`)
- [Ship damaged](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) (`STH_tribbles.11`)

## Triggered By (1)

Events that fire this event:

- [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`) - from option 1
- [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`) - from option 1, option 2
- [Ship damaged](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) (`STH_tribbles.11`) - from option 1, option 2
- [A Tribble free zone](https://www.stnewhorizons.org/ai/events/STH_tribbles.12.md) (`STH_tribbles.12`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md)
- depth 1: [Tribbles on the loose!](https://www.stnewhorizons.org/ai/events/STH_tribbles.7.md) (`STH_tribbles.7`) <- **this event**
- depth 2: [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`)
- depth 2: [Ship damaged](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) (`STH_tribbles.11`)
- depth 2: [A Tribble free zone](https://www.stnewhorizons.org/ai/events/STH_tribbles.12.md) (`STH_tribbles.12`)
- depth 2: [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`)
- depth 3: [Victory!](https://www.stnewhorizons.org/ai/events/STH_tribbles.9.md) (`STH_tribbles.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
