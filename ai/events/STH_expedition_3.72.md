# Three Year Mission 3: Primitive Culture Found

- **Type:** Event
- **ID:** `STH_expedition_3.72`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.72](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Primitive Culture Found (text key `STH_expedition.72.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSkinOfEvil2` ([image](https://www.stnewhorizons.org/pictures/theSkinOfEvil2.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

The people on the planet below are fascinating, clearly undergoing a renaissance, exploring new forms of art and culture.

Whilst extremely interesting, there is nothing further we can learn and we should continue the mission.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_3"* is set
  - Remember this as target *"sth_expedition_leader_3"*
  - +100 Add Experience
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - Remember this as target *"sth_expedition_ship_3"*

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `STH_expedition.72.a`

### Effects

- **Randomly choose one of:**
  - **33:**
    - Large Plus Fixed Society Reward: **yes**
  - **33:**
    - Large Plus Fixed Consumer Goods Reward: **yes**
  - **33:**
    - Large Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.71.md) (`STH_expedition_3.71`) - via option 1 "Let's investigate."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.61`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.61.md)
- depth 5: [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.71.md) (`STH_expedition_3.71`)
- depth 6: [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.72.md) (`STH_expedition_3.72`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
