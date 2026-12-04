# Ceasefire Comes into Effect

- **Type:** Event
- **ID:** `STH_policy.45`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.45](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Ceasefire Comes into Effect (text key `STH_policy.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starbase_one` ([image](https://www.stnewhorizons.org/pictures/starbase_one.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Thanks to the timely intervention by an outside party the ongoing \[From.GetName\] has arrived at a ceasefire, with all parties withdrawing their forces back behind their borders and powering down their weapons.

Only time will tell how long this will last, but many are calling for the opportunity to give peace a chance.

## Options (1)

1. Ceasefire.

## Option 1 of 1: Ceasefire.

Button text key: `STH_policy.45.a`

### Effects

- Large Scaling Unity Reward: **yes**
- ***Behind the scenes:***
  - **The source:**
    - **Every War Participant:**
      - Trigger event [STH_policy.46](https://www.stnewhorizons.org/ai/events/STH_policy.46.md)
    - End War Effect: **yes**

### Triggers events

- [Ceasefire in place](https://www.stnewhorizons.org/ai/events/STH_policy.46.md) (`STH_policy.46`)

## Triggered By (1)

Events that fire this event:

- [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.42.md) (`STH_policy.42`) - via option 1 "The war must end."

## Triggers (1)

Events this event fires:

- [Ceasefire in place](https://www.stnewhorizons.org/ai/events/STH_policy.46.md) (`STH_policy.46`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Peacekeeping](https://www.stnewhorizons.org/ai/events/STH_policy.40.md) (`STH_policy.40`)
- depth 11: [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.41.md) (`STH_policy.41`)
- depth 12: [End the War!](https://www.stnewhorizons.org/ai/events/STH_policy.42.md) (`STH_policy.42`)
- depth 13: [Ceasefire Comes into Effect](https://www.stnewhorizons.org/ai/events/STH_policy.45.md) (`STH_policy.45`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
