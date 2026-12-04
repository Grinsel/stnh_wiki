# Primitive Culture Found

- **Type:** Event
- **ID:** `STH_gamma.111`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.111](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.111)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Primitive Culture Found (text key `STH_gamma.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fridays_child` ([image](https://www.stnewhorizons.org/pictures/fridays_child.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

On arriving in orbit of the mysterious planet, our science teams have found evidence of a primitive pre-warp race undergoing a technolgical and sociological revolution. The assembled science teams have requested a closer look at the species on the planet's surface. An undercover mission would enable us get better readings from the colony.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"STH_gamma_111_block"* (10 days)
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*

## Options (3)

1. Take the readings from Orbit.
2. Send an away team.
3. Return to previous course.

## Option 1 of 3: Take the readings from Orbit.

Button text key: `STH_gamma.111.a`

### Effects

- **The owner:**
  - Tiny Fixed Energy Cost: **yes**
  - **Add Stored Research:**
    - Type: Society
    - `amount = 300`
- **The leader:**
  - +100 Add Experience
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_fleet_1"* is set
- **Then do:**
  - Trigger event [STH_gamma.201](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) after 360 days (random delay up to 30 days)
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_fleet_2"* is set
- **Then do:**
  - Trigger event [STH_gamma.203](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) after 360 days (random delay up to 30 days)
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_fleet_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.203](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) after 360 days (random delay up to 30 days)

### Triggers events

- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md)
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md)

## Option 2 of 3: Send an away team.

Button text key: `STH_gamma.111.b`

### Effects

- **The owner:**
  - Small Fixed Influence Cost: **yes**
- **The leader:**
  - +150 Add Experience
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `factor = 10`
        - **The leader:**
          - **Any one of:**
            - Is Hero: **yes**
            - Has Total Skill: at least 4
      - Trigger event [STH_gamma.112](https://www.stnewhorizons.org/ai/events/STH_gamma.112.md) after 7 days (random delay up to 2 days)
    - **30:**
      - Trigger event [STH_gamma.113](https://www.stnewhorizons.org/ai/events/STH_gamma.113.md) after 7 days (random delay up to 2 days)

### Triggers events

- [Mission Successful](https://www.stnewhorizons.org/ai/events/STH_gamma.112.md) (`STH_gamma.112`)
- [Away team captured!](https://www.stnewhorizons.org/ai/events/STH_gamma.113.md) (`STH_gamma.113`)

## Option 3 of 3: Return to previous course.

Button text key: `STH_gamma.111.c`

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

- [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`) - via option 1 "Set course."

## Triggers (5)

Events this event fires:

- [Mission Successful](https://www.stnewhorizons.org/ai/events/STH_gamma.112.md) (`STH_gamma.112`) - from option 2
- [Away team captured!](https://www.stnewhorizons.org/ai/events/STH_gamma.113.md) (`STH_gamma.113`) - from option 2
- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - from option 1
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 3

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_gamma.111.md) (`STH_gamma.111`) <- **this event**

## Flags set by this event

`STH_gamma_111_block`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
