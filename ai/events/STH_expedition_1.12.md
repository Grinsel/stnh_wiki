# Three Year Mission 1: Ancient Civilisation - Research found

- **Type:** Event
- **ID:** `STH_expedition_1.12`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.12](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Ancient Civilisation - Research found (text key `STH_expedition.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

Our survey teams could find little of any real physical value amongst the ruins, but the ancient storage banks contain terabytes of information on projects that will provide our scientists with much needed research and data once it is deciphered. We should extract what we can from these systems.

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

1. Begin the download.

## Option 1 of 1: Begin the download.

Button text key: `STH_expedition.12.a`

### Effects

- **Randomly choose one of:**
  - **33:**
    - Medium Plus Fixed Engineering Reward: **yes**
  - **33:**
    - Medium Plus Fixed Society Reward: **yes**
  - **33:**
    - Medium Plus Fixed Physics Reward: **yes**
- **Target "sth expedition leader 1":**
  - +150 Add Experience
  - **If the following is true:**
    - Leader Class: Scientist
  - **Then do:**
    - **Randomly choose one of:**
      - **90:**
      - **10:**
        - Gain trait: **Archaeologist**
  - **If the following is true:**
    - Is Stnh Commander: **yes**
  - **Then do:**
    - **Randomly choose one of:**
      - **95:**
      - **5:**
        - Gain trait: **Resilient**

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`) - via option 1 "Begin the investigation."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`)
- depth 2: [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.12.md) (`STH_expedition_1.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
