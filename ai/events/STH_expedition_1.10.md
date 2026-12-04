# Three Year Mission 1: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_1.10`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.10](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Planet Survey (text key `STH_expedition.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cargoBay` ([image](https://www.stnewhorizons.org/pictures/cargoBay.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

Our survey has uncovered rich veins of minerals and other rare resources scattered across the planet's surface. With no sentient lifeforms on the planet, we are free to claim the resources for ourselves. Time to deploy the mining equipment and fill our cargo bays.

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

## Options (1)

1. Deploy the mining operation.

## Option 1 of 1: Deploy the mining operation.

Button text key: `STH_expedition.10.a`

### Effects

- **Randomly choose one of:**
  - **25:**
    - Medium Plus Fixed Alloys Reward: **yes**
  - **25:**
    - Massive Fixed Minerals Reward: **yes**
  - **25:**
    - Medium Fixed Pergium Reward: **yes**
  - **25:**
    - Massive Fixed Cordrazine Reward: **yes**
  - **25:**
    - Huge Fixed Dilithium Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md) (`STH_expedition_1.8`) - via option 1 "Begin the survey."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md) (`STH_expedition_1.8`)
- depth 2: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.10.md) (`STH_expedition_1.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
