# Three Year Mission 2: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_2.33`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.33](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Planet Survey (text key `STH_expedition.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description

\[sth_expedition_leader_2.GetName\] has identified a planet on long range scans that deserves a closer look.

Our scientists recommend an in depth survey of the planet to see what mysteries that can be uncovered.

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

1. Start the survey.

## Option 1 of 1: Start the survey.

Button text key: `STH_expedition.33.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_expedition_2.34](https://www.stnewhorizons.org/ai/events/STH_expedition_2.34.md) after 3 days
    - **60:**
      - Trigger event [STH_expedition_2.35](https://www.stnewhorizons.org/ai/events/STH_expedition_2.35.md) after 3 days

### Triggers events

- [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.34.md) (`STH_expedition_2.34`)
- [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.35.md) (`STH_expedition_2.35`)

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md) - via its own effects (not a specific option)
- [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md) - via its own effects (not a specific option)
- [`STH_expedition_2.32`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.32.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.34.md) (`STH_expedition_2.34`) - from option 1
- [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.35.md) (`STH_expedition_2.35`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md)
- depth 5: [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.33.md) (`STH_expedition_2.33`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
