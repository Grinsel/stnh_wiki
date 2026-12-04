# Three Year Mission 2: Ancient Fleet

- **Type:** Event
- **ID:** `STH_expedition_2.38`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.38](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.38)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Ancient Fleet (text key `STH_expedition.38.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description

Our weapons officer has made an interesting discovery - the remains of a radiation based weapon attached to one of the more badly damaged ships.

These weapons have always been morally dubious across the galaxy and whilst we cannot salvage a working weapon, we could easily use this salvage to boost our own research.

Alternatively we could destroy the weapon to prevent anyone else gaining access to this technology.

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

## Options (2)

1. Take the Research.
2. Destroy the weapons.

## Option 1 of 2: Take the Research.

Button text key: `STH_expedition.38.a`

### Effects

- Large Fixed Influence Cost: **yes**
- **Randomly choose one of:**
  - **33:**
    - **Add Stored Research:**
      - Type: Engineering
      - `amount = 100`
  - **33:**
    - **Add Stored Research:**
      - Type: Physics
      - `amount = 200`
  - **33:**
    - **Gain monthly resources (scaled):**
      - Resource: Engineering Research
      - `value = 12`
      - `min = 250`
      - `max = 100000`
- **Target "sth expedition leader 2":**
  - +150 Add Experience
  - **If the following is true:**
    - Is Stnh Commander: **yes**
  - **Then do:**
    - **Randomly choose one of:**
      - **90:**
      - **10:**
        - Gain trait: **Reckless**

## Option 2 of 2: Destroy the weapons.

Button text key: `STH_expedition.13.b`

### Effects

- Massive Fixed Influence Reward: **yes**
- **Add Stored Research:**
  - Type: Physics
  - `amount = 50`
- **Target "sth expedition leader 2":**
  - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 2: Ancient Fleet](https://www.stnewhorizons.org/ai/events/STH_expedition_2.36.md) (`STH_expedition_2.36`) - via option 1 "Begin investigation."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md)
- depth 5: [Three Year Mission 2: Ancient Fleet](https://www.stnewhorizons.org/ai/events/STH_expedition_2.36.md) (`STH_expedition_2.36`)
- depth 6: [Three Year Mission 2: Ancient Fleet](https://www.stnewhorizons.org/ai/events/STH_expedition_2.38.md) (`STH_expedition_2.38`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
