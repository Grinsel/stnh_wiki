# Asteroid Facility

- **Type:** Event
- **ID:** `STH_gamma.131`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.131](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.131)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Asteroid Facility (text key `STH_gamma.131.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_Augments2` ([image](https://www.stnewhorizons.org/pictures/augments2.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Our away team has returned from the facility with a wealth of new research on the stellar phenomenon occurring within the system.

We have collected the information and will send it back to our scientists at home for further investigation.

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

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_gamma.131.a`

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - **Randomly choose one of:**
    - **33:**
      - **Add Stored Research:**
        - Type: Physics
        - `amount = 250`
    - **33:**
      - **Add Stored Research:**
        - Type: Society
        - `amount = 250`
    - **33:**
      - **Add Stored Research:**
        - Type: Engineering
        - `amount = 250`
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

- [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`) - via option 2 "Investigate the facility."

## Triggers (1)

Events this event fires:

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`)
- depth 3: [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.131.md) (`STH_gamma.131`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
