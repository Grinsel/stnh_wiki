# Station Abandoned

- **Type:** Event
- **ID:** `STH_militaryship.132`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.132](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.132)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Station Abandoned (text key `STH_militaryship.132.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Despite leaving the station to its own fate, the crew were able to avert the crisis and save the station from exploding, whilst the crew on the station are unaware that they were abandoned many senior members within our government are displeased with the handling of the situation.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Small Fixed Energy Reward: **yes**

## Triggered By (2)

Events that fire this event:

- [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.131.md) (`STH_militaryship.131`) - via option 5 "Abandon the Research Station."
- [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.141.md) (`STH_militaryship.141`) - via option 5 "Abandon the Research Station."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.130`](https://www.stnewhorizons.org/ai/events/STH_militaryship.130.md)
- depth 2: [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.131.md) (`STH_militaryship.131`)
- depth 3: [Station Abandoned](https://www.stnewhorizons.org/ai/events/STH_militaryship.132.md) (`STH_militaryship.132`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
