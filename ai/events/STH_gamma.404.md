# Fleet has returned home

- **Type:** Event
- **ID:** `STH_gamma.404`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.404](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.404)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Fleet has returned home (text key `STH_gamma.401.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

The mission is complete and all that remains is to debrief the Captain and crew. A lot of experience will have been gained from the Gamma Quadrant, with many lives impacted for better or worse.

The expedition leader is free to return to duty and the fleet is now unlocked and ready to resume service.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"gamma_mission_ship_3"* is set
  - Remember this as target *"gamma_ship_name"*
  - **The leader:**
    - Remember this as target *"gamma_leader_name"*
  - **The fleet:**
    - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. Welcome home.

## Option 1 of 1: Welcome home.

Button text key: `STH_gamma.401.a`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gamma_mission_fleet_3"* is set
  - **The owner:**
    - Remove country flag *"gamma_3_ongoing"*
  - Set Event Locked: **no**
  - Remove fleet flag *"gamma_mission_fleet_3"*
  - Remove fleet flag *"gamma_mission_3"*
  - **The leader:**
    - +150 Add Experience
    - Lose trait: **On an Expedition**
    - Remove leader flag *"gamma_mission_leader_3"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"gamma_mission_ship_3"* is set
  - Remove ship flag *"gamma_mission_ship_3"*

## Triggered By (1)

Events that fire this event:

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) - via option 7 "Recall Gamma Quadrant Expedition 3."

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
- depth 9: [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`)
- depth 10: [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.404.md) (`STH_gamma.404`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
