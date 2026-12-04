# Three Year Mission 3: Strange New Worlds

- **Type:** Event
- **ID:** `STH_expedition_3.66`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.66](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.66)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Strange New Worlds (text key `STH_expedition.66.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cargoBay` ([image](https://www.stnewhorizons.org/pictures/cargoBay.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

Our teams have found a surplus of minerals produced as a by-product of the mysterious facility.

We believe we can collect some of these minerals and resources without harming the ecosystem.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_3"* is set
  - Remember this as target *"sth_expedition_leader_3"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - Remember this as target *"sth_expedition_ship_3"*

## Options (1)

1. An excellent find.

## Option 1 of 1: An excellent find.

Button text key: `STH_expedition.66.a`

### Effects

- **Randomly choose one of:**
  - **25:**
    - Massive Plus Fixed Alloys Reward: **yes**
  - **25:**
    - Massive Fixed Consumer Goods Reward: **yes**
  - **25:**
    - Large Fixed Duranium Reward: **yes**
  - **25:**
    - Huge Plus Fixed Kemocite Reward: **yes**
  - **25:**
    - Large Plus Fixed Dilithium Reward: **yes**
  - **25:**
    - Huge Fixed Cordrazine Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 3: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_3.63.md) (`STH_expedition_3.63`) - via option 1 "Start the survey."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md)
- depth 5: [Three Year Mission 3: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_3.63.md) (`STH_expedition_3.63`)
- depth 6: [Three Year Mission 3: Strange New Worlds](https://www.stnewhorizons.org/ai/events/STH_expedition_3.66.md) (`STH_expedition_3.66`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
