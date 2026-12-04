# Three Year Mission 2: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_2.34`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.34](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Planet Survey (text key `STH_expedition.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talax` ([image](https://www.stnewhorizons.org/pictures/talax.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description

On closer inspection the planet appears to be a true geographical masterpiece with many mysteries to be uncovered.

The away team spent the next several days exploring the caves and collecting samples. Eventually the time comes to move on, but the experience gained will greatly benefit all those who were involved.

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

## Options (1)

1. An excellent experience.

## Option 1 of 1: An excellent experience.

Button text key: `STH_expedition.34.a`

### Effects

- **Target "sth expedition leader 2":**
  - ***Behind the scenes:***
    - **Randomly choose one of:**
      - **20:**
        - +1000 Add Experience
        - Gain trait: **Expertise: New Worlds**
      - **30:**
        - +500 Add Experience
      - **50:**
        - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.33.md) (`STH_expedition_2.33`) - via option 1 "Start the survey."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md)
- depth 5: [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.33.md) (`STH_expedition_2.33`)
- depth 6: [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.34.md) (`STH_expedition_2.34`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
