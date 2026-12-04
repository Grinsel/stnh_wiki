# Ship's defences breached

- **Type:** Event
- **ID:** `STH_gamma.234`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.234](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.234)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Ship's defences breached (text key `STH_gamma.234.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deadOfficer` ([image](https://www.stnewhorizons.org/pictures/deadOfficer.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

\[Root.GetRulerTitle\] we have had a report back from the Executive Officer of the \[gamma_ship_name.GetName\], the report confirms that the ship was boarded and following a firefight the Commanding Officer and an alien guest Eav'oq were killed by an invading party whilst trying to protect an alien species.

Without a leader and with the ship heavily damaged it is clear the mission cannot continue and must be recalled.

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

1. Recall the Fleet.

## Option 1 of 1: Recall the Fleet.

Button text key: `STH_gamma.234.a`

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
- **The leader:**
  - **Kill leader:**
    - Show Notification: **yes**
- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"tosk_eavoq"* is set
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Fleet under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.232.md) (`STH_gamma.232`) - via option 1 "Attempt to defend the ship."

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) (`STH_gamma.231`)
- depth 5: [Fleet under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.232.md) (`STH_gamma.232`)
- depth 6: [Ship's defences breached](https://www.stnewhorizons.org/ai/events/STH_gamma.234.md) (`STH_gamma.234`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
