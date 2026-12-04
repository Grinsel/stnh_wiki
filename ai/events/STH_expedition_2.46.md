# Three Year Mission 2: Ship Under Attack

- **Type:** Event
- **ID:** `STH_expedition_2.46`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.46](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.46)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Ship Under Attack (text key `STH_expedition.46.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle3` ([image](https://www.stnewhorizons.org/pictures/spaceBattle3.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description

Scans have picked up a small civilian ship under attack by a number of attack fighters. Their ships shields are failing and they will not be able to last much longer.

It appears the aggressors have little interest in our ship, but that would change if we engage them. What are our orders sir?

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_2"* is set
  - Remember this as target *"sth_expedition_leader_2"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_2"* is set
  - Remember this as target *"sth_expedition_ship_2"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_2"* is set
  - Remember this as target *"sth_expedition_fleet_2"*

## Options (2)

1. Battle Stations.
2. This is not our fight.

## Option 1 of 2: Battle Stations.

Button text key: `STH_expedition.21.a`

### Effects

- **Target "sth expedition leader 2":**
  - +250 Add Experience
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 4`
        - **Target "sth expedition leader 2":**
          - Is Hero: **yes**
      - **Modifier:**
        - `factor = 1.1`
        - **Target "sth expedition leader 2":**
          - Has Total Skill: more than 4
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition fleet 2":**
          - Num Ships: more than 3
      - Trigger event [STH_expedition_2.47](https://www.stnewhorizons.org/ai/events/STH_expedition_2.47.md)
    - **25:**
      - **Modifier:**
        - `factor = 1.2`
        - **Target "sth expedition leader 2":**
          - Is Hero: **no**
      - **Modifier:**
        - `factor = 1.1`
        - **Target "sth expedition leader 2":**
          - +1 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition fleet 2":**
          - Num Ships: fewer than 2
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition ship 2":**
          - Ship class is **Science Ship**
      - Trigger event [STH_expedition_2.48](https://www.stnewhorizons.org/ai/events/STH_expedition_2.48.md)
    - **25:**
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition leader 2":**
          - Is Hero: **yes**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "sth expedition leader 2":**
          - Has Total Skill: more than 3
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition fleet 2":**
          - Num Ships: more than 3
      - **Modifier:**
        - `factor = 1.5`
        - **Target "sth expedition ship 2":**
          - Has Component: Escape Pods OR Has Component: Escape Pods OR Has Component: Escape Pods
      - Trigger event [STH_expedition_2.1002](https://www.stnewhorizons.org/ai/events/STH_expedition_2.1002.md)

### Triggers events

- [Three Year Mission 2: Victory](https://www.stnewhorizons.org/ai/events/STH_expedition_2.47.md) (`STH_expedition_2.47`)
- [Three Year Mission 2: Defeat](https://www.stnewhorizons.org/ai/events/STH_expedition_2.48.md) (`STH_expedition_2.48`)
- [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.1002.md) (`STH_expedition_2.1002`)

## Option 2 of 2: This is not our fight.

Button text key: `STH_expedition.46.b`

### Effects

- **Target "sth expedition leader 2":**
  - -50 Add Experience

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md) - via its own effects (not a specific option)
- [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md) - via its own effects (not a specific option)
- [`STH_expedition_2.32`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.32.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Three Year Mission 2: Victory](https://www.stnewhorizons.org/ai/events/STH_expedition_2.47.md) (`STH_expedition_2.47`) - from option 1
- [Three Year Mission 2: Defeat](https://www.stnewhorizons.org/ai/events/STH_expedition_2.48.md) (`STH_expedition_2.48`) - from option 1
- [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.1002.md) (`STH_expedition_2.1002`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md)
- depth 5: [Three Year Mission 2: Ship Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_2.46.md) (`STH_expedition_2.46`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
