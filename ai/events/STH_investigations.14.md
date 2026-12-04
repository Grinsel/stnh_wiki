# Ship breaks free

- **Type:** Event
- **ID:** `STH_investigations.14`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.14](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.14)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Ship breaks free (text key `STH_investigations.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

With engines at full power, the \[investigating_ship.GetName\] is able to break free of the gravity pull from the Black hole and warp to safety.

## Options (1)

1. A lucky escape.

## Option 1 of 1: A lucky escape.

Button text key: `STH_investigations.14.a`

### Effects

- **The leader:**
  - +100 Add Experience

## Triggered By (1)

Events that fire this event:

- [Ship being pulled into Black Hole](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) (`STH_investigations.12`) - via option 1 "Divert all power to the engines."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.10.md) (`STH_investigations.10`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.11.md) (`STH_investigations.11`)
- depth 1: [Ship being pulled into Black Hole](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) (`STH_investigations.12`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.13.md) (`STH_investigations.13`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_investigations.14.md) (`STH_investigations.14`) <- **this event**
- depth 2: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_investigations.15.md) (`STH_investigations.15`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
