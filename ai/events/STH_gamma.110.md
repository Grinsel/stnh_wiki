# Gamma Quadrant... Intresting Planet on sensors

- **Type:** Event
- **ID:** `STH_gamma.110`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.110](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.110)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Gamma Quadrant... Intresting Planet on sensors (text key `STH_gamma.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

The crew of the \[gamma_ship_name.GetName\] have picked up an unusual planet on long range scanners that warrants further investigation. The science officer recommends setting course.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"STH_gamma.110_started"* (400 days)
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*

## Options (2)

1. Set course.
2. It is not worth our time.

## Option 1 of 2: Set course.

Button text key: `STH_gamma.110.a`

### Effects

- **The owner:**
  - Gain Influence -10, Energy Credits -50
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **The owner:**
          - Country flag *"STH_gamma_111_block"* is set
      - Trigger event [STH_gamma.111](https://www.stnewhorizons.org/ai/events/STH_gamma.111.md) after 7 days
    - **25:**
      - Trigger event [STH_gamma.116](https://www.stnewhorizons.org/ai/events/STH_gamma.116.md) after 7 days
    - **25:**
      - Trigger event [STH_gamma.117](https://www.stnewhorizons.org/ai/events/STH_gamma.117.md) after 7 days
    - **25:**
      - Trigger event [STH_gamma.118](https://www.stnewhorizons.org/ai/events/STH_gamma.118.md) after 7 days

### Triggers events

- [Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_gamma.111.md) (`STH_gamma.111`)
- [New Culture Discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.116.md) (`STH_gamma.116`)
- [A lifeless planet found](https://www.stnewhorizons.org/ai/events/STH_gamma.117.md) (`STH_gamma.117`)
- [MIneral rich planet found](https://www.stnewhorizons.org/ai/events/STH_gamma.118.md) (`STH_gamma.118`)

## Option 2 of 2: It is not worth our time.

Button text key: `STH_gamma.110.b`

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

## Triggered By (9)

Events that fire this event:

- [`STH_gamma.101`](https://www.stnewhorizons.org/ai/events/STH_gamma.101.md) - via its own effects (not a specific option)
- [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md) - via its own effects (not a specific option)
- [`STH_gamma.103`](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md) - via its own effects (not a specific option)
- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - via its own effects (not a specific option)
- [`STH_gamma.202`](https://www.stnewhorizons.org/ai/events/STH_gamma.202.md) - via its own effects (not a specific option)
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) - via its own effects (not a specific option)
- [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) - via its own effects (not a specific option)
- [`STH_gamma.302`](https://www.stnewhorizons.org/ai/events/STH_gamma.302.md) - via its own effects (not a specific option)
- [`STH_gamma.303`](https://www.stnewhorizons.org/ai/events/STH_gamma.303.md) - via its own effects (not a specific option)

## Triggers (5)

Events this event fires:

- [Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_gamma.111.md) (`STH_gamma.111`) - from option 1
- [New Culture Discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.116.md) (`STH_gamma.116`) - from option 1
- [A lifeless planet found](https://www.stnewhorizons.org/ai/events/STH_gamma.117.md) (`STH_gamma.117`) - from option 1
- [MIneral rich planet found](https://www.stnewhorizons.org/ai/events/STH_gamma.118.md) (`STH_gamma.118`) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`) <- **this event**

## Flags set by this event

`STH_gamma.110_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
