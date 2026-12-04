# Three Year Mission 1: Distress Call

- **Type:** Event
- **ID:** `STH_expedition_1.27`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.27](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Distress Call (text key `STH_expedition.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

While not every distress call can be answered, each failure to respond to incidents reflects poorly on the \[Root.GetName\]'s reputation is this part of space.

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

1. Continue the mission.

## Option 1 of 1: Continue the mission.

Button text key: `STH_expedition.27.a`

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md) (`STH_expedition_1.25`) - via option 2 "We cannot spare the ships.", option 3 "This does not concern us."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md) (`STH_expedition_1.25`)
- depth 2: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.27.md) (`STH_expedition_1.27`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
