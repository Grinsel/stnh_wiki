# Diplomat Escort - Failure

- **Type:** Event
- **ID:** `STH_militaryship.104`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.104](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort - Failure (text key `STH_militaryship.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Initial talks with \[militarymission_escort_country1.GetName\] did not go well and despite many hours of talks from both sides our diplomatic team have deemed the endeavour a failure leaving parties on both sides disappointed and relationships strained, however thankfully famed hero \[militarymissionLeader1.GetName\] was able to step in at the last minuit to salvage the conference and allow it to continue.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_hero_mission.7.a`

### Effects

- Gain Energy Credits +75, Influence +15

## Triggered By (1)

Events that fire this event:

- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`) - via option 2 "Ask \[militarymissionLeader1.GetName\] to salvage something."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`)
- depth 1: [Diplomat Escort - Failure](https://www.stnewhorizons.org/ai/events/STH_militaryship.104.md) (`STH_militaryship.104`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
