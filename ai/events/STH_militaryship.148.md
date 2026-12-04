# This kind of behaviour is not tolerated

- **Type:** Event
- **ID:** `STH_militaryship.148`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.148](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.148)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** This kind of behaviour is not tolerated (text key `STH_militaryship.148.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

It has become clear that the head scientist lied about the emergency and diverted valuable resources from were they could otherwise been used to this system. An example must me set that this kind of behaviour is not tolerated.

## Options (2)

1. Punish the head scientist.
2. Execute the head scientist.

## Option 1 of 2: Punish the head scientist.

Button text key: `STH_militaryship.148.a`

### Effects

- **The owner:**
  - Very Small Scaling Unity Reward: **yes**

## Option 2 of 2: Execute the head scientist.

Button text key: `STH_militaryship.148.b`

### Shows if

The option is only shown if:

- Has civic **The Strongest Survives** OR Has **Fanatic Militarist** ethic OR Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [No emergency detected](https://www.stnewhorizons.org/ai/events/STH_militaryship.142.md) (`STH_militaryship.142`) - via option 5 "Punish the head scientist for wasting time and resources."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [No emergency detected](https://www.stnewhorizons.org/ai/events/STH_militaryship.142.md) (`STH_militaryship.142`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [No emergency detected](https://www.stnewhorizons.org/ai/events/STH_militaryship.142.md) (`STH_militaryship.142`)
- depth 1: [This kind of behaviour is not tolerated](https://www.stnewhorizons.org/ai/events/STH_militaryship.148.md) (`STH_militaryship.148`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
