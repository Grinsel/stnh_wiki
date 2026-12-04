# Fleet Defeated

- **Type:** Event
- **ID:** `STH_gamma.152`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.152](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.152)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Fleet Defeated (text key `STH_gamma.152.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] I am saddened to report the lost of \[gamma_leader_name.GetName\] and the crew of \[gamma_ship_name.GetName\] in battle against their enemy.

This puts a serious dent in the expedition and the Admiralty board have decided to terminate the mission and order the fleet back home.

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

1. A tragic defeat.

## Option 1 of 1: A tragic defeat.

Button text key: `STH_gamma.152.a`

### Effects

- **The fleet:**
  - Remove fleet flag *"gamma_mission_fleet_1"*
  - Remove fleet flag *"gamma_mission_fleet_2"*
  - Remove fleet flag *"gamma_mission_fleet_3"*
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
- Destroy Ship: THIS
- **The owner:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition to the Denkiri Arm. OR Is Situation Type: Expedition to the Obatta Cluster. OR Is Situation Type: Expedition to the Chamra Vortex.
    - Abort Situation: This

## Triggered By (1)

Events that fire this event:

- [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.150.md) (`STH_gamma.150`) - via option 1 "Stand and Fight."

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.150.md) (`STH_gamma.150`)
- depth 3: [Fleet Defeated](https://www.stnewhorizons.org/ai/events/STH_gamma.152.md) (`STH_gamma.152`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
