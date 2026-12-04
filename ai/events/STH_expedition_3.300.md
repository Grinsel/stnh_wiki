# Three Year Mission 3: Mission Complete

- **Type:** Event
- **ID:** `STH_expedition_3.300`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.300](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Mission Complete (text key `STH_expedition.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerHome` ([image](https://www.stnewhorizons.org/pictures/caretakerHome.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

The mission is complete and all that remains is to debrief the Captain and crew. A lot of experience will have been gained from the mission, with many lives impacted for better or worse.

The expedition leader is free to return to duty whilst the ship will undergo a full refit and a new ship will be provide at the homeworld.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"sth_expedition_recalled"* is set
  - Country flag *"STH_expedition_3_300_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_3"* is set
  - Remember this as target *"sth_expedition_leader_3"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - Remember this as target *"sth_expedition_ship_3"*

## Options (1)

1. Congratulations.

## Option 1 of 1: Congratulations.

Button text key: `STH_expedition.300.a`

### Effects

- Set country flag *"STH_expedition_3_300_cooldown"* (10 days)
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - Remove ship flag *"sth_expedition_ship_3"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_3"* is set
  - Remove fleet flag *"sth_expedition_fleet_3"*
  - Set Event Locked: **no**
  - **Set Location:**
    - **Target:** owner.capital_scope
    - +300 Distance
    - +100 Angle
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_3"* is set
  - Remember this as target *"sth_expedition_leader_3"*
  - Lose trait: **On an Expedition**
  - +250 Add Experience
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Expedition: To Boldly Go
  - Abort Situation: This

### Flags set

`STH_expedition_3_300_cooldown`

## Triggered By (1)

Events that fire this event:

- [Expedition Menu](https://www.stnewhorizons.org/ai/events/STH_policy.80.md) (`STH_policy.80`) - via option 3 "Recall Expedition 3."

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
- depth 10: [Three Year Mission 3: Mission Complete](https://www.stnewhorizons.org/ai/events/STH_expedition_3.300.md) (`STH_expedition_3.300`) <- **this event**

## Flags set by this event

`STH_expedition_3_300_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
