# Three Year Mission 1: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_1.8`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.8](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Planet Survey (text key `STH_expedition.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

\[sth_expedition_leader_1.GetName\] has identified a rare planet on long range scans that could use a closer look.

Our scientists recommend an in depth survey of the planet to see what mysteries that can be uncovered.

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

1. Begin the survey.

## Option 1 of 1: Begin the survey.

Button text key: `STH_expedition.8.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_expedition_1.9](https://www.stnewhorizons.org/ai/events/STH_expedition_1.9.md) after 3 days
    - **10:**
      - Trigger event [STH_expedition_1.10](https://www.stnewhorizons.org/ai/events/STH_expedition_1.10.md) after 3 days
  - **Randomly choose one of:**
    - **33:**
      - Set country flag *"STH_expedition_1_9_1"* (10 days)
    - **33:**
      - Set country flag *"STH_expedition_1_9_2"* (10 days)
    - **33:**
      - Set country flag *"STH_expedition_1_9_3"* (10 days)

### Triggers events

- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.9.md) (`STH_expedition_1.9`)
- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.10.md) (`STH_expedition_1.10`)

### Flags set

`STH_expedition_1_9_1`, `STH_expedition_1_9_2`, `STH_expedition_1_9_3`

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md) - via its own effects (not a specific option)
- [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md) - via its own effects (not a specific option)
- [`STH_expedition_1.7`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.7.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.9.md) (`STH_expedition_1.9`) - from option 1
- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.10.md) (`STH_expedition_1.10`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md) (`STH_expedition_1.8`) <- **this event**

## Flags set by this event

`STH_expedition_1_9_1`, `STH_expedition_1_9_2`, `STH_expedition_1_9_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
