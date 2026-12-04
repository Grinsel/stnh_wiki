# Three Year Mission 3: Primitive Culture Found

- **Type:** Event
- **ID:** `STH_expedition_3.71`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.71](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.71)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Primitive Culture Found (text key `STH_expedition.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSkinOfEvil1` ([image](https://www.stnewhorizons.org/pictures/theSkinOfEvil1.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

Our probes have found a pre-warp culture, and our on-board anthropologists would like to take a closer look whilst taking every precaution not to interfere with the development of these people. We maybe able to view a glimpse of how our own civilisation developed into the thriving culture we have today.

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

## Options (2)

1. Let's investigate.
2. Ignore.

## Option 1 of 2: Let's investigate.

Button text key: `STH_expedition.71.a`

### Effects

- **Randomly choose one of:**
  - **70:**
    - *Log: "STH_expedition.72 - OK"*
    - Trigger event [STH_expedition_3.72](https://www.stnewhorizons.org/ai/events/STH_expedition_3.72.md) after 5 days (random delay up to 1 days)
  - **30:**
    - *Log: "STH_expedition.73 - Disastor"*
    - Trigger event [STH_expedition_3.73](https://www.stnewhorizons.org/ai/events/STH_expedition_3.73.md) after 5 days (random delay up to 1 days)

### Triggers events

- [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.72.md) (`STH_expedition_3.72`)
- [Three Year Mission 3: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_3.73.md) (`STH_expedition_3.73`)

## Option 2 of 2: Ignore.

Button text key: `STH_expedition.71.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_3.61`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.61.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.72.md) (`STH_expedition_3.72`) - from option 1
- [Three Year Mission 3: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_3.73.md) (`STH_expedition_3.73`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.61`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.61.md)
- depth 5: [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.71.md) (`STH_expedition_3.71`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
