# Three Year Mission 1: Primitive Culture Found

- **Type:** Event
- **ID:** `STH_expedition_1.16`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.16](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Primitive Culture Found (text key `STH_expedition.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerPlanet` ([image](https://www.stnewhorizons.org/pictures/caretakerPlanet.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

The people on the planet below are fascinating, clearly undergoing a renaissance, exploring new forms of art and culture. Whilst extremely interesting, there is nothing further we can learn and we should continue the mission.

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

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `STH_expedition.16.a`

### Effects

- **Randomly choose one of:**
  - **33:**
    - Small Fixed Society Reward: **yes**
  - **33:**
    - Tiny Fixed Minerals Reward: **yes**
  - **33:**
    - Large Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.15.md) (`STH_expedition_1.15`) - via option 1 "Let's investigate."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md)
- depth 3: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.15.md) (`STH_expedition_1.15`)
- depth 4: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.16.md) (`STH_expedition_1.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
