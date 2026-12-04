# STH_cause_effect.20.name

- **Type:** Event
- **ID:** `STH_cause_effect.20`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.20](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.20)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** STH_cause_effect.20.name (as shown in the wiki's event list; text key `STH_cause_effect.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Putting the ship into full reverse fails, as the ship is unable to move in time, the second ship unable to stop ploughs straight into \[cause_effect_ship.GetName\] causing devastating damage. The \[cause_effect_ship.GetName\] is in dire straits, with the starboard warp nacelle having suffered extreme damage from an impact. As casualty reports flood in and the ship's systems start failing, The Commander orders all hands to escape pods as the Engineering chief tries desperately to shut down the warp engines. At that moment, the nacelle completely blows out, sending the \[cause_effect_ship.GetName\] into a helpless spin. The engine shutdown failed, ejection systems are offline, and a warp core breach is imminent. As a fire engulfs the bridge, \[cause_effect_leader.GetName\] orders all hands to abandon ship. Alas, it is too late, as the ship explodes, killing everybody aboard.

## Description variant 2 of 2

The ship emits a tractor beam it is too late - the ship, unable to change course, collides with the starboard warp nacelle, causing it to explode and resulting in devastating damage. The \[cause_effect_ship.GetName\] is in dire straits, with the starboard warp nacelle having suffered extreme damage from an impact. As casualty reports flood in and the ship's systems start failing, The Commander orders all hands to escape pods as the Engineering chief tries desperately to shut down the warp engines. At that moment, the nacelle completely blows out, sending the \[cause_effect_ship.GetName\] into a helpless spin. The engine shutdown failed, ejection systems are offline, and a warp core breach is imminent. As a fire engulfs the bridge, \[cause_effect_leader.GetName\] orders all hands to abandon ship. Alas, it is too late, as the ship explodes, killing everybody aboard.

## Options (3)

1. Full Reverse.
2. Listen to the commander.
3. Use the tractor beam.

## Option 1 of 3: Full Reverse.

Button text key: `STH_cause_effect.20.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_cause_effect.17](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md)
    - **30:**
      - Trigger event [STH_cause_effect.16](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md)

### Triggers events

- [Free from the loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md) (`STH_cause_effect.16`)
- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`)

## Option 2 of 3: Listen to the commander.

Button text key: `STH_cause_effect.20.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.17](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md)

### Triggers events

- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`)

## Option 3 of 3: Use the tractor beam.

Button text key: `STH_cause_effect.20.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.17](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md)

### Triggers events

- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`)

## Triggered By (1)

Events that fire this event:

- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.19.md) (`STH_cause_effect.19`) - via option 1 "The ship is destroyed a final time."

## Triggers (2)

Events this event fires:

- [Free from the loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md) (`STH_cause_effect.16`) - from option 1
- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.17.md) (`STH_cause_effect.17`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`)
- depth 6: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`)
- depth 7: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)
- depth 8: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.12.md) (`STH_cause_effect.12`)
- depth 9: [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`)
- depth 10: [Free from the loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md) (`STH_cause_effect.16`)
- depth 11: [STH_cause_effect.20.name](https://www.stnewhorizons.org/ai/events/STH_cause_effect.20.md) (`STH_cause_effect.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
