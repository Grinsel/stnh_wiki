# Ship Destroyed, escape pods found!

- **Type:** Event
- **ID:** `STH_expedition_3.1002`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.1002](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Ship Destroyed, escape pods found! (text key `STH_expedition_1.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am receiving reports that following a battle we have picked up reports of \[Root.GetName\] escape pods and debris coming from the last known location of our expeditionary fleet. We have dispatched a team to retrieve the survivors and bring them home.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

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
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_3"* is set
  - Remember this as target *"sth_expedition_fleet_3"*

## Options (1)

1. Bring the Ship Home.

## Option 1 of 1: Bring the Ship Home.

Button text key: `STH_expedition_2.1002.a`

### Effects

- Large Fixed Influence Cost: **yes**
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - **The fleet:**
    - **The leader:**
      - Unassign leader
  - Destroy Ship: THIS
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_3"* is set
  - Remove fleet flag *"sth_expedition_fleet_3"*
  - **The leader:**
    - Unassign leader
  - Set Event Locked: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_3"* is set
  - Remove leader flag *"sth_expedition_leader_3"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Expedition: To Boldly Go
  - Abort Situation: This

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 3: Ship Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_3.77.md) (`STH_expedition_3.77`) - via option 1 "Battle Stations."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md)
- depth 5: [Three Year Mission 3: Ship Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_3.77.md) (`STH_expedition_3.77`)
- depth 6: [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_3.1002.md) (`STH_expedition_3.1002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
