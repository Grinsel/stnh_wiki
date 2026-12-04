# SOS Call Recieved

- **Type:** Event
- **ID:** `STH_gamma.220`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.220](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.220)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** SOS Call Recieved (text key `STH_gamma.220.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_generic_ship` ([image](https://www.stnewhorizons.org/pictures/generic.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

We are receiving an SOS on our long range scanners, we are unable to tell who is calling for aid at this range, but it is our duty to respond to any call for help.

Shall we set course?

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

## Options (2)

1. Prepare to render aid.
2. This is not our business.

## Option 1 of 2: Prepare to render aid.

Button text key: `STH_gamma.220.a`

### Effects

- **The owner:**
  - Medium Fixed Influence Reward: **yes**
- Trigger event [STH_gamma.221](https://www.stnewhorizons.org/ai/events/STH_gamma.221.md) after 5 days

### Triggers events

- [`STH_gamma.221`](https://www.stnewhorizons.org/ai/events/STH_gamma.221.md)

## Option 2 of 2: This is not our business.

Button text key: `STH_gamma.220.b`

### Effects

- **The leader:**
  - -25 Add Experience
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Triggered By (2)

Events that fire this event:

- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - via its own effects (not a specific option)
- [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_gamma.221`](https://www.stnewhorizons.org/ai/events/STH_gamma.221.md) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.220.md) (`STH_gamma.220`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
