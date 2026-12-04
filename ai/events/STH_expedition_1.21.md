# Three Year Mission 1: Under Attack

- **Type:** Event
- **ID:** `STH_expedition_1.21`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.21](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Under Attack (text key `STH_expedition.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle3` ([image](https://www.stnewhorizons.org/pictures/spaceBattle3.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

Captain, we are under attack, an identified vessel has dropped out of warp claiming we have trespassed into their space. Scans indicate their weapons are formidable and it appears they are eager to back up their threat. Should we stand our ground or leave this sector?

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set
  - Remember this as target *"sth_expedition_leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - Remember this as target *"sth_expedition_ship_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_1"* is set
  - Remember this as target *"sth_expedition_fleet_1"*

## Options (2)

1. Battle Stations.
2. Retreat.

## Option 1 of 2: Battle Stations.

Button text key: `STH_expedition.21.a`

### Effects

- **Target "sth expedition leader 1":**
  - +250 Add Experience
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 4`
        - **Target "sth expedition leader 1":**
          - Is Hero: **yes**
      - **Modifier:**
        - `factor = 1.1`
        - **Target "sth expedition leader 1":**
          - Has Total Skill: more than 4
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition fleet 1":**
          - Num Ships: more than 3
      - Trigger event [STH_expedition_1.22](https://www.stnewhorizons.org/ai/events/STH_expedition_1.22.md)
    - **25:**
      - **Modifier:**
        - `factor = 1.2`
        - **Target "sth expedition leader 1":**
          - Is Hero: **no**
      - **Modifier:**
        - `factor = 1.1`
        - **Target "sth expedition leader 1":**
          - +1 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition fleet 1":**
          - Num Ships: fewer than 2
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition ship 1":**
          - Ship class is **Science Ship**
      - Trigger event [STH_expedition_1.23](https://www.stnewhorizons.org/ai/events/STH_expedition_1.23.md)
    - **25:**
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition leader 1":**
          - Is Hero: **yes**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "sth expedition leader 1":**
          - Has Total Skill: more than 3
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition fleet 1":**
          - Num Ships: more than 3
      - **Modifier:**
        - `factor = 1.5`
        - **Target "sth expedition ship 1":**
          - Has Component: Escape Pods OR Has Component: Escape Pods OR Has Component: Escape Pods
      - Trigger event [STH_expedition_1.1002](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1002.md)

### Triggers events

- [Three Year Mission 1: Victory](https://www.stnewhorizons.org/ai/events/STH_expedition_1.22.md) (`STH_expedition_1.22`)
- [Three Year Mission 1: Defeat](https://www.stnewhorizons.org/ai/events/STH_expedition_1.23.md) (`STH_expedition_1.23`)
- [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1002.md) (`STH_expedition_1.1002`)

## Option 2 of 2: Retreat.

Button text key: `STH_expedition.21.b`

### Effects

- **Target "sth expedition leader 1":**
  - -50 Add Experience

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md) - via its own effects (not a specific option)
- [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md) - via its own effects (not a specific option)
- [`STH_expedition_1.7`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.7.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Three Year Mission 1: Victory](https://www.stnewhorizons.org/ai/events/STH_expedition_1.22.md) (`STH_expedition_1.22`) - from option 1
- [Three Year Mission 1: Defeat](https://www.stnewhorizons.org/ai/events/STH_expedition_1.23.md) (`STH_expedition_1.23`) - from option 1
- [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1002.md) (`STH_expedition_1.1002`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md) (`STH_expedition_1.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
