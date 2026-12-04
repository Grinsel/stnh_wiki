# Three Year Mission 1: Victory

- **Type:** Event
- **ID:** `STH_expedition_1.22`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.22](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Victory (text key `STH_expedition.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipAttacked` ([image](https://www.stnewhorizons.org/pictures/starshipAttacked.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

The aggressors were no match for the skill and power of our ship and we managed to make a statement against those who would challenge the \[Root.GetName\].

As an added bonus we were able to collect a decent amount of salvage from the wreckage of the destroyed ship. We should collect it before moving on with the mission.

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

## Options (1)

1. Victory.

## Option 1 of 1: Victory.

Button text key: `STH_expedition.22.a`

### Effects

- **Target "sth expedition leader 1":**
  - +300 Add Experience
  - **Randomly choose one of:**
    - **90:**
    - **3:**
      - **Modifier:**
        - `factor = 0`
        - Has trait **Resilient**
      - Gain trait: **Resilient**
    - **5:**
      - **Modifier:**
        - `factor = 0`
        - Has trait **Fleet Logistician**
      - Gain trait: **Fleet Logistician**
    - **2:**
      - **Modifier:**
        - `factor = 0`
        - Has trait **Squadron Leader**
      - Gain trait: **Squadron Leader**
- **Randomly choose one of:**
  - **33:**
    - Small Fixed Alloys Reward: **yes**
  - **33:**
    - Gain Dilithium +150, Alloys +100
  - **33:**
    - Gain Minerals +150, Alloys +350

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md) (`STH_expedition_1.21`) - via option 1 "Battle Stations."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md) (`STH_expedition_1.21`)
- depth 2: [Three Year Mission 1: Victory](https://www.stnewhorizons.org/ai/events/STH_expedition_1.22.md) (`STH_expedition_1.22`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
