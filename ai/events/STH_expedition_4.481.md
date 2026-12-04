# Flagship 3-Year Mission Year 3: Attacked

- **Type:** Event
- **ID:** `STH_expedition_4.481`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.481](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.481)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 3: Attacked (text key `STH_expedition.481.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle3` ([image](https://www.stnewhorizons.org/pictures/spaceBattle3.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Scans have picked up a small civilian passenger ship under attack by a group of interstellar pirates, the ships shields are failing and they will not be able to last much longer. It looks like they are after the crew to sell into slavery. We could engage the attackers but it would be a risky venture, with small reward.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (2)

1. Engage the pirates.
2. This is not our fight.

## Option 1 of 2: Engage the pirates.

Button text key: `STH_expedition.481.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 4`
        - **Target "sth expedition hero Leader 1":**
          - Is Hero: **yes**
      - **Modifier:**
        - `factor = 1.1`
        - **Target "sth expedition hero Leader 1":**
          - Has Total Skill: more than 4
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition hero fleet":**
          - Num Ships: more than 3
      - Trigger event [STH_expedition_4.482](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md)
    - **25:**
      - **Modifier:**
        - `factor = 1.2`
        - **Target "sth expedition hero Leader 1":**
          - Is Hero: **no**
      - **Modifier:**
        - `factor = 1.1`
        - **Target "sth expedition hero Leader 1":**
          - +1 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition hero fleet":**
          - Num Ships: fewer than 2
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition hero ship":**
          - Ship class is **Science Ship**
      - Trigger event [STH_expedition_4.483](https://www.stnewhorizons.org/ai/events/STH_expedition_4.483.md)
    - **25:**
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition hero Leader 1":**
          - Is Hero: **yes**
      - **Modifier:**
        - `factor = 1.5`
        - **Target "sth expedition hero Leader 1":**
          - Has Total Skill: more than 3
      - **Modifier:**
        - `factor = 2`
        - **Target "sth expedition hero fleet":**
          - Num Ships: more than 3
      - **Modifier:**
        - `factor = 1.5`
        - **Target "sth expedition hero ship":**
          - Has Component: Escape Pods OR Has Component: Escape Pods OR Has Component: Escape Pods
      - Trigger event [STH_expedition_4.1002](https://www.stnewhorizons.org/ai/events/STH_expedition_4.1002.md)

### Triggers events

- [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.483.md) (`STH_expedition_4.483`)
- [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.1002.md) (`STH_expedition_4.1002`)

## Option 2 of 2: This is not our fight.

Button text key: `STH_expedition.481.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`) - from option 1
- [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.483.md) (`STH_expedition_4.483`) - from option 1
- [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.1002.md) (`STH_expedition_4.1002`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
