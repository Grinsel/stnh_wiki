# Ship Destroyed

- **Type:** Event
- **ID:** `STH_investigations.15`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.15](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.15)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Ship Destroyed (text key `STH_investigations.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

Despite the best efforts of the \[investigating_ship.GetName\] and her crew their efforts were not enough to escape the pull of the black hole without additonal power from the engines. The ship was pulled in and destroyed.

## Options (1)

1. A terrible loss.

## Option 1 of 1: A terrible loss.

Button text key: `STH_investigations.15.a`

### Effects

- Destroy Ship: THIS

## Triggered By (1)

Events that fire this event:

- [Ship being pulled into Black Hole](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) (`STH_investigations.12`) - via option 2 "Keep pushing the engines."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.9`](https://www.stnewhorizons.org/ai/events/STH_investigations.9.md)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.10.md) (`STH_investigations.10`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.11.md) (`STH_investigations.11`)
- depth 1: [Ship being pulled into Black Hole](https://www.stnewhorizons.org/ai/events/STH_investigations.12.md) (`STH_investigations.12`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.13.md) (`STH_investigations.13`)
- depth 2: [Ship breaks free](https://www.stnewhorizons.org/ai/events/STH_investigations.14.md) (`STH_investigations.14`)
- depth 2: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_investigations.15.md) (`STH_investigations.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
