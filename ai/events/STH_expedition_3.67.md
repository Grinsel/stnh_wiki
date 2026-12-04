# Three Year Mission 3: Mysterious Starbase

- **Type:** Event
- **ID:** `STH_expedition_3.67`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.67](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.67)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Mysterious Starbase (text key `STH_expedition.67.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

Our scans have picked up the remains of an abandoned starbase which appears to be equipped with repair facilities adaptable to a wide variety of ships. There are no life signs aboard the station.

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

1. Send in a team.

## Option 1 of 1: Send in a team.

Button text key: `STH_expedition.67.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Trigger event [STH_expedition_3.68](https://www.stnewhorizons.org/ai/events/STH_expedition_3.68.md) after 3 days
    - **33:**
      - Trigger event [STH_expedition_3.69](https://www.stnewhorizons.org/ai/events/STH_expedition_3.69.md) after 3 days
    - **33:**
      - Trigger event [STH_expedition_3.70](https://www.stnewhorizons.org/ai/events/STH_expedition_3.70.md) after 3 days

### Triggers events

- [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.68.md) (`STH_expedition_3.68`)
- [Three Year Mission 3: Ancient Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.69.md) (`STH_expedition_3.69`)
- [Three Year Mission 3: No data found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.70.md) (`STH_expedition_3.70`)

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.68.md) (`STH_expedition_3.68`) - from option 1
- [Three Year Mission 3: Ancient Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.69.md) (`STH_expedition_3.69`) - from option 1
- [Three Year Mission 3: No data found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.70.md) (`STH_expedition_3.70`) - from option 1

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md)
- depth 5: [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.67.md) (`STH_expedition_3.67`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
