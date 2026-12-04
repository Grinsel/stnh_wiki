# Children of Time

- **Type:** Event
- **ID:** `STH_gamma.315`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.315](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.315)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Children of Time (text key `STH_gamma.315.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_childrenOfTime` ([image](https://www.stnewhorizons.org/pictures/childrenOfTime.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have recieve a report from one of our fleets in the Gamma Quadrant, the flagship of the expedition fleet the \[gamma_ship_name.GetName\] has been reported missing in action. They were last seen investigating a planet with a mysterious energy barrior, but when a ship was sent to investigate we could find no sign of the ship or life on the planet. The only strange readings came in the form of 200 year old scattered debris on the northen continent.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (1)

1. Recall the Fleet.

## Option 1 of 1: Recall the Fleet.

Button text key: `STH_gamma.315.a`

### Effects

- **The owner:**
  - Medium Large Fixed Influence Reward: **yes**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition to the Denkiri Arm. OR Is Situation Type: Expedition to the Obatta Cluster. OR Is Situation Type: Expedition to the Chamra Vortex.
    - Abort Situation: This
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

## Triggered By (1)

Events that fire this event:

- [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.313.md) (`STH_gamma.313`) - via option 2 "Stick to the original plan."

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.314.md) (`STH_gamma.314`)
- depth 5: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.313.md) (`STH_gamma.313`)
- depth 6: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.315.md) (`STH_gamma.315`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
