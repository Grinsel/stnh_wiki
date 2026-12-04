# One of our cultural treasures was stolen!

- **Type:** Event
- **ID:** `STH_relic_hunters.7002`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.7002](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.7002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** One of our cultural treasures was stolen! (text key `STH_relic_hunters.7002.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_archaeologists_escaping` ([image](https://www.stnewhorizons.org/pictures/archaeologists_escaping.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

The \[STH_relic_hunters_hiring_country.GetName\] has hired a team of relic hunters to steal our cultural treasures! Our \[STH_relic_hunters_mark_country.GetInternalSecurityName\] forces were unable to stop them!

## Options (1)

1. We must recover our heritage!

## Option 1 of 1: We must recover our heritage!

Button text key: `STH_relic_hunters.7002.a`

### Effects

- Set country flag *"STH_relic_hunters_relic_thief_known"*

### Flags set

`STH_relic_hunters_relic_thief_known`

## Triggered By (1)

Events that fire this event:

- [A Successful Heist!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.759.md) (`STH_relic_hunters.759`) - via option 1 "Time to share the spoils!"

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`)
- depth 6: [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.756.md) (`STH_relic_hunters.756`)
- depth 8: [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.751.md) (`STH_relic_hunters.751`)
- depth 9: [Escape!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.755.md) (`STH_relic_hunters.755`)
- depth 10: [A Successful Heist!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.759.md) (`STH_relic_hunters.759`)
- depth 11: [One of our cultural treasures was stolen!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7002.md) (`STH_relic_hunters.7002`) <- **this event**

## Flags set by this event

`STH_relic_hunters_relic_thief_known`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
