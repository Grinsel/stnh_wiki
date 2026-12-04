# Away team captured!

- **Type:** Event
- **ID:** `STH_gamma.113`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.113](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.113)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Away team captured! (text key `STH_gamma.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseNorthStar3` ([image](https://www.stnewhorizons.org/pictures/northStar3.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

\[Root.GetRulerName\] reports in from the \[gamma_fleet_name.GetName\] are troubling, the away team who went in disguised as the natives have been captured by forces on the planet.

Believing the away team to be part of an enemy faction. Our security forces have put together a plan to retrieve them, however it could lead to casualties on both sides.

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

## Options (2)

1. Send in rescue.
2. Abandon the team.

## Option 1 of 2: Send in rescue.

Button text key: `STH_gamma.113.a`

### Effects

- **The leader:**
  - -10 Add Experience
- **The owner:**
  - Gain Influence -50, Energy Credits -50
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has Total Skill: at least 4
      - Trigger event [STH_gamma.114](https://www.stnewhorizons.org/ai/events/STH_gamma.114.md) after 5 days
    - **50:**
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has Total Skill: at least 4
      - Trigger event [STH_gamma.115](https://www.stnewhorizons.org/ai/events/STH_gamma.115.md) after 5 days

### Triggers events

- [Away team rescued](https://www.stnewhorizons.org/ai/events/STH_gamma.114.md) (`STH_gamma.114`)
- [Mission a disaster](https://www.stnewhorizons.org/ai/events/STH_gamma.115.md) (`STH_gamma.115`)

## Option 2 of 2: Abandon the team.

Button text key: `STH_gamma.113.b`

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

- [Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_gamma.111.md) (`STH_gamma.111`) - via option 2 "Send an away team."

## Triggers (3)

Events this event fires:

- [Away team rescued](https://www.stnewhorizons.org/ai/events/STH_gamma.114.md) (`STH_gamma.114`) - from option 1
- [Mission a disaster](https://www.stnewhorizons.org/ai/events/STH_gamma.115.md) (`STH_gamma.115`) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_gamma.111.md) (`STH_gamma.111`)
- depth 4: [Away team captured!](https://www.stnewhorizons.org/ai/events/STH_gamma.113.md) (`STH_gamma.113`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
