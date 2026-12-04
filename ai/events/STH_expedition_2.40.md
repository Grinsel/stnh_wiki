# Three Year Mission 2: Primitive Culture Found

- **Type:** Event
- **ID:** `STH_expedition_2.40`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.40](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Primitive Culture Found (text key `STH_expedition.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description

Our probes have found a pre-warp culture, and our on-board anthropologists would like to take a closer look whilst taking every precaution not to interfere with the development of these people. We maybe able to view a glimpse of how our own civilisation developed into the thriving culture we have today.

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

1. Let's investigate.
2. Ignore.

## Option 1 of 2: Let's investigate.

Button text key: `STH_expedition.40.a`

### Effects

- **Randomly choose one of:**
  - **70:**
    - *Log: "STH_expedition.40 - OK"*
    - Trigger event [STH_expedition_2.41](https://www.stnewhorizons.org/ai/events/STH_expedition_2.41.md) after 5 days (random delay up to 1 days)
  - **30:**
    - *Log: "STH_expedition.40 - Disastor"*
    - Trigger event [STH_expedition_2.42](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) after 5 days (random delay up to 1 days)

### Triggers events

- [Three Year Mission 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_2.41.md) (`STH_expedition_2.41`)
- [Three Year Mission 2: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) (`STH_expedition_2.42`)

## Option 2 of 2: Ignore.

Button text key: `STH_expedition.15.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Three Year Mission 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_2.41.md) (`STH_expedition_2.41`) - from option 1
- [Three Year Mission 2: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) (`STH_expedition_2.42`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md)
- depth 5: [Three Year Mission 2: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_2.40.md) (`STH_expedition_2.40`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
