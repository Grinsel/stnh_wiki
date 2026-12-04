# Assimilation Cube Destroyed

- **Type:** Event
- **ID:** `STH_borg_story.59`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.59](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.59)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Assimilation Cube Destroyed (text key `STH_borg_story.59.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Cube 100359 has been defeated in a massive battle, resulting in the loss of all drones aboard. We must engage contingency protocols immediately. We will return to assimilate the \[borg_target_invasion.GetName\] another day.

## Description variant 2 of 2

The Borg Cube approaching \[borg_planet_target.GetName\] has been defeated in a massive battle that cost many ships and the lives of their crews. The sacrifice of these brave souls to protect \[borg_planet_target.GetName\] will be remembered across the quadrant for generations. It seems, for the moment, that the \[borg_target_invasion.GetName\] is safe.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`) - via option 1 "A vital victory."

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [Assimilation Cube Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.59.md) (`STH_borg_story.59`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
