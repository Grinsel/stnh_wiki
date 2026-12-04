# Diplomat Escort

- **Type:** Event
- **ID:** `STH_militaryship.108`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.108](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Diplomat Escort (text key `STH_militaryship.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Our diplomats are now in the care of \[militarymissionLeader1.GetName\] and are on their way to meet with at the conference on \[militarymission_escort_country1.Capital.GetName\], we have put a lot of trust in this mission and it must succeed.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`) - via option 1 "Set a course for \[militarymission_escort_country2.Capital.GetName\]."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`)
- depth 1: [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md)
- depth 2: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`)
- depth 3: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`)
- depth 4: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.108.md) (`STH_militaryship.108`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
