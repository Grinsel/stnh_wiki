# Three Year Mission 1: Ancient Civilisation - Nothing

- **Type:** Event
- **ID:** `STH_expedition_1.14`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.14](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Ancient Civilisation - Nothing (text key `STH_expedition.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

Our teams have investigated the ruined capital city but were unable to uncover anything or value, the ghosts of the long departed seem to linger in the now empty meeting rooms and once crowded marketplaces. We may never know what happened to the people here.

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

1. Time to continue the mission.

## Option 1 of 1: Time to continue the mission.

Button text key: `STH_expedition.14.a`

### Effects

- **Target "sth expedition leader 1":**
  - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`) - via option 1 "Begin the investigation."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`)
- depth 2: [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_1.14.md) (`STH_expedition_1.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
