# Three Year Mission 1: Ancient Civilisation - Weapons!

- **Type:** Event
- **ID:** `STH_expedition_1.13`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.13](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Ancient Civilisation - Weapons! (text key `STH_expedition.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

Our survey teams have uncovered the remains of the vast arrays of weapons, presumably used in the destruction of the planet, as two sides engaged in a deadly civil war that appeared to leave no survivors.

Whilst consider ancient and quite primitive by our standards, these weapons have a unique biological component that could still provide deadly against our foes.

We have two options, keep these deadly and unethical weapons or break them down to their core components so that they can never be used to harm again.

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

## Options (2)

1. Take the weapons for research.
2. Destroy the weapons.

## Option 1 of 2: Take the weapons for research.

Button text key: `STH_expedition.13.a`

### Effects

- Medium Fixed Influence Cost: **yes**
- **Randomly choose one of:**
  - **33:**
    - **Add Stored Research:**
      - Type: Engineering
      - `amount = 100`
  - **33:**
    - **Add Stored Research:**
      - Type: Physics
      - `amount = 300`
  - **33:**
    - **Gain monthly resources (scaled):**
      - Resource: Engineering Research
      - `value = 12`
      - `min = 250`
      - `max = 100000`
- **Target "sth expedition leader 1":**
  - +150 Add Experience
  - **If the following is true:**
    - Is Stnh Commander: **yes**
  - **Then do:**
    - **Randomly choose one of:**
      - **70:**
      - **30:**
        - Gain trait: **Reckless**

## Option 2 of 2: Destroy the weapons.

Button text key: `STH_expedition.13.b`

### Effects

- Massive Fixed Influence Reward: **yes**
- **Add Stored Research:**
  - Type: Physics
  - `amount = 50`
- **Target "sth expedition leader 1":**
  - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`) - via option 1 "Begin the investigation."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`)
- depth 2: [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.13.md) (`STH_expedition_1.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
