# Three Year Mission 1: Ancient Civilisation

- **Type:** Event
- **ID:** `STH_expedition_1.11`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.11](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Ancient Civilisation (text key `STH_expedition.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

Our scans have picked up the remains of an ancient civilisation - long since lost to time but possibly Tkonian in design. A more in-depth investigation will hopefully provide more information about the history of these long gone people.

Who knows what secrets lie within the ruin cities and desolate ships that scatter the system?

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

1. Begin the investigation.

## Option 1 of 1: Begin the investigation.

Button text key: `STH_expedition.11.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Trigger event [STH_expedition_1.12](https://www.stnewhorizons.org/ai/events/STH_expedition_1.12.md) after 3 days
    - **33:**
      - Trigger event [STH_expedition_1.13](https://www.stnewhorizons.org/ai/events/STH_expedition_1.13.md) after 3 days
    - **33:**
      - Trigger event [STH_expedition_1.14](https://www.stnewhorizons.org/ai/events/STH_expedition_1.14.md) after 3 days

### Triggers events

- [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.12.md) (`STH_expedition_1.12`)
- [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.13.md) (`STH_expedition_1.13`)
- [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_1.14.md) (`STH_expedition_1.14`)

## Triggered By (2)

Events that fire this event:

- [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md) - via its own effects (not a specific option)
- [`STH_expedition_1.7`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.7.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.12.md) (`STH_expedition_1.12`) - from option 1
- [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.13.md) (`STH_expedition_1.13`) - from option 1
- [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_1.14.md) (`STH_expedition_1.14`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
