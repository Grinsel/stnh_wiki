# Fleet has returned home

- **Type:** Event
- **ID:** `STH_gamma.401`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.401](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.401)

## Properties

- **Event type:** Ship (`ship_event`)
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

- **The fleet:**
  - **If the following is true:**
    - Fleet flag *"gamma_mission_fleet_1"* is set
  - **Then do:**
    - **The owner:**
      - Remove country flag *"gamma_1_ongoing"*
  - **If the following is true:**
    - Fleet flag *"gamma_mission_fleet_2"* is set
  - **Then do:**
    - **The owner:**
      - Remove country flag *"gamma_2_ongoing"*
  - **If the following is true:**
    - Fleet flag *"gamma_mission_fleet_3"* is set
  - **Then do:**
    - **The owner:**
      - Remove country flag *"gamma_3_ongoing"*
  - **The fleet:**
    - Remove fleet flag *"gamma_mission_fleet_1"*
    - Remove fleet flag *"gamma_mission_fleet_2"*
    - Remove fleet flag *"gamma_mission_fleet_3"*
    - Remove fleet flag *"gamma_mission_1"*
    - Remove fleet flag *"gamma_mission_2"*
    - Remove fleet flag *"gamma_mission_3"*
    - Set Event Locked: **no**
  - Set Event Locked: **no**
- **If the following is true:**
  - **The leader:**
    - Leader flag *"gamma_mission_leader_1"* is set
- **Then do:**
  - **The owner:**
    - Remove country flag *"gamma_1_ongoing"*
- **If the following is true:**
  - **The leader:**
    - Leader flag *"gamma_mission_leader_2"* is set
- **Then do:**
  - **The owner:**
    - Remove country flag *"gamma_2_ongoing"*
- **If the following is true:**
  - **The leader:**
    - Leader flag *"gamma_mission_leader_3"* is set
- **Then do:**
  - **The owner:**
    - Remove country flag *"gamma_3_ongoing"*
- **The leader:**
  - +150 Add Experience
  - Lose trait: **On an Expedition**
  - Remove leader flag *"gamma_mission_leader_1"*
  - Remove leader flag *"gamma_mission_leader_2"*
  - Remove leader flag *"gamma_mission_leader_3"*

## Triggered By (1)

Events that fire this event:

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - via option 1 "Welcome home."

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.401.md) (`STH_gamma.401`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
