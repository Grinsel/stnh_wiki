# cstorms.905

- **Type:** Event
- **ID:** `cstorms.905`
- **Listed in:** [Events > cstorms](https://www.stnewhorizons.org/ai/events/groups/cstorms.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=cstorms&selectedEvent=cstorms.905](https://www.stnewhorizons.org/events.html?namespace=cstorms&selectedEvent=cstorms.905)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `cstorms` (faction: generic, category: anomaly, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `cosmic_storms_events_1.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"stnh_cosmic_storms_on"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is Tng Era: **no**
  - Years passed: at least 10
  - Years passed: fewer than 150
- **Then do:**
  - **Try Spawn Natural Storm:**
    - MAX STORM COUNT: Value:Storm Early Game Spawn Max Cap Scaled
    - SPAWN CHANCE: Value:Storm Early Game Spawn Chance Scaled
    - Cooldown: $TIME|Y$: Value:Storm Early Game Cooldown In Days Scaled
  - *Log: "New Cosmic Storm Spawned Early"*
- **If the following is true:**
  - Is Tng Era: **yes**
  - Years passed: at least 5
  - Years passed: fewer than 40
- **Then do:**
  - **Try Spawn Natural Storm:**
    - MAX STORM COUNT: Value:Storm Early Game Spawn Max Cap Scaled
    - SPAWN CHANCE: Value:Storm Early Game Spawn Chance Scaled
    - Cooldown: $TIME|Y$: Value:Storm Early Game Cooldown In Days Scaled
  - *Log: "New Cosmic Storm Spawned TNG 1"*
- **If the following is true:**
  - Is Tng Era: **no**
  - Years passed: at least 150
- **Then do:**
  - **Try Spawn Natural Storm:**
    - MAX STORM COUNT: Value:Storm Early Game Spawn Max Cap Scaled
    - SPAWN CHANCE: Value:Storm Early Game Spawn Chance Scaled
    - Cooldown: $TIME|Y$: Value:Storm Early Game Cooldown In Days Scaled
  - *Log: "New Cosmic Storm Spawned Late"*
- **If the following is true:**
  - Is Tng Era: **yes**
  - Years passed: at least 41
- **Then do:**
  - **Try Spawn Natural Storm:**
    - MAX STORM COUNT: Value:Storm Early Game Spawn Max Cap Scaled
    - SPAWN CHANCE: Value:Storm Early Game Spawn Chance Scaled
    - Cooldown: $TIME|Y$: Value:Storm Early Game Cooldown In Days Scaled
  - *Log: "New Cosmic Storm Spawned TNG 2"*
- *Log: "New Cosmic Storm Spawned"*

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 30 "Storms Mode - OFF."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`cstorms.905`](https://www.stnewhorizons.org/ai/events/cstorms.905.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
