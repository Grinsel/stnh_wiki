# Three Year Mission 1: Distress Call

- **Type:** Event
- **ID:** `STH_expedition_1.25`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.25](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Distress Call (text key `STH_expedition.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

A distress call has been detected not far from \[sth_expedition_leader_1.GetName\]'s location .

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

## Options (3)

1. Dispatch a rescue mission.
2. We cannot spare the ships.
3. This does not concern us.

## Option 1 of 3: Dispatch a rescue mission.

Button text key: `STH_expedition.25.a`

### Effects

- Trigger event [STH_expedition_1.26](https://www.stnewhorizons.org/ai/events/STH_expedition_1.26.md) after 3 days

### Triggers events

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.26.md) (`STH_expedition_1.26`)

## Option 2 of 3: We cannot spare the ships.

Button text key: `STH_expedition.25.b`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- Small Fixed Unity Cost: **yes**
- Trigger event [STH_expedition_1.27](https://www.stnewhorizons.org/ai/events/STH_expedition_1.27.md) after 2 days

### Triggers events

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.27.md) (`STH_expedition_1.27`)

## Option 3 of 3: This does not concern us.

Button text key: `STH_expedition.25.c`

### Shows if

The option is only shown if:

- Is not Xenophile

### Effects

- Trigger event [STH_expedition_1.27](https://www.stnewhorizons.org/ai/events/STH_expedition_1.27.md) after 2 days

### Triggers events

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.27.md) (`STH_expedition_1.27`)

## Triggered By (3)

Events that fire this event:

- [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md) - via its own effects (not a specific option)
- [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md) - via its own effects (not a specific option)
- [`STH_expedition_1.7`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.7.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.26.md) (`STH_expedition_1.26`) - from option 1
- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.27.md) (`STH_expedition_1.27`) - from option 2, option 3

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md) (`STH_expedition_1.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
