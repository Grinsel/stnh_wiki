# A Tribble free zone

- **Type:** Event
- **ID:** `STH_tribbles.12`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.12](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** A Tribble free zone (text key `STH_tribbles.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

After the crews pulled double and triple shifts, the crew of \[tribble_ship.GetName\] managed to clear all Tribbles from within the ship and return life to normal.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"tribble_ship"*

## Options (1)

1. Ship cleared of Tribbles.

## Option 1 of 1: Ship cleared of Tribbles.

Button text key: `STH_tribbles.12.a`

### Effects

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - +200 Add Experience
    - **Randomly choose one of:**
      - **50:**
      - **50:**
        - Gain trait: **Tribble Companion**
- Remove modifier **"Tribbles on the ship"**

## Triggered By (1)

Events that fire this event:

- [Tribbles on the loose!](https://www.stnewhorizons.org/ai/events/STH_tribbles.7.md) (`STH_tribbles.7`) - via option 1 "Actively remove the Tribbles."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md)
- depth 1: [Tribbles on the loose!](https://www.stnewhorizons.org/ai/events/STH_tribbles.7.md) (`STH_tribbles.7`)
- depth 2: [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`)
- depth 2: [Ship damaged](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) (`STH_tribbles.11`)
- depth 2: [A Tribble free zone](https://www.stnewhorizons.org/ai/events/STH_tribbles.12.md) (`STH_tribbles.12`) <- **this event**
- depth 2: [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`)
- depth 3: [Victory!](https://www.stnewhorizons.org/ai/events/STH_tribbles.9.md) (`STH_tribbles.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
