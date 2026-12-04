# Three Year Mission 3: Mysterious Starbase

- **Type:** Event
- **ID:** `STH_expedition_3.68`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.68](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.68)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Mysterious Starbase (text key `STH_expedition.68.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ancientCapsule1` ([image](https://www.stnewhorizons.org/pictures/ancientCapsule1.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

Our survey teams found a number of strange looking pieces of equipment but were ultimately unable to restart the facility. The Captain was able to pick up some valuable experience, but sadly not a lot else.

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

1. Study the facility.

## Option 1 of 1: Study the facility.

Button text key: `STH_expedition.68.a`

### Effects

- **Randomly choose one of:**
  - **25:**
    - Large Plus Fixed Engineering Reward: **yes**
  - **25:**
    - Large Plus Fixed Physics Reward: **yes**
  - **25:**
    - Large Plus Fixed Society Reward: **yes**
  - **25:**
    - **Target "sth expedition leader 3":**
      - +100 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.67.md) (`STH_expedition_3.67`) - via option 1 "Send in a team."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md)
- depth 5: [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.67.md) (`STH_expedition_3.67`)
- depth 6: [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.68.md) (`STH_expedition_3.68`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
