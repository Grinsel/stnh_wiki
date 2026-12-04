# Station Destroyed

- **Type:** Event
- **ID:** `STH_militaryship.133`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.133](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.133)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Station Destroyed (text key `STH_militaryship.133.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

As expected the research station's reactor was destroyed and without the support of our rescue teams the station and its research has been lost with all hands.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "research target 1":**
  - Destroy Ship: THIS

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Large Fixed Crew Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.131.md) (`STH_militaryship.131`) - via option 5 "Abandon the Research Station."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.130`](https://www.stnewhorizons.org/ai/events/STH_militaryship.130.md)
- depth 2: [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.131.md) (`STH_militaryship.131`)
- depth 3: [Station Destroyed](https://www.stnewhorizons.org/ai/events/STH_militaryship.133.md) (`STH_militaryship.133`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
