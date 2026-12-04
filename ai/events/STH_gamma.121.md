# The Quickening

- **Type:** Event
- **ID:** `STH_gamma.121`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.121](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.121)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** The Quickening (text key `STH_gamma.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_quickening1` ([image](https://www.stnewhorizons.org/pictures/the_quickening_1.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Our sensors have indicated that the planet is within the territory of the Dominion, readings from the planet surface seem very different from the long range estimates. It is clear that there is a population of humanoids living in the remains of a ruined society with the remnants of a once powerful civilisation in tatters all around them.

Our CMO indicates that many of the life signs are erratic at best and it is clear they are in need of aid.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set
    - **Not:** Country flag *"gamma_mission_teplan"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (2)

1. Investigate this further.
2. Reverse course.

## Option 1 of 2: Investigate this further.

Button text key: `STH_gamma.121.a`

### Effects

- Trigger event [STH_gamma.122](https://www.stnewhorizons.org/ai/events/STH_gamma.122.md) after 10 days (random delay up to 5 days)

### Triggers events

- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.122.md) (`STH_gamma.122`)

## Option 2 of 2: Reverse course.

Button text key: `STH_gamma.121.b`

### Effects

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

## Triggered By (1)

Events that fire this event:

- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.120.md) (`STH_gamma.120`) - via option 1 "Set a course."

## Triggers (2)

Events this event fires:

- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.122.md) (`STH_gamma.122`) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.120.md) (`STH_gamma.120`)
- depth 3: [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.121.md) (`STH_gamma.121`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
