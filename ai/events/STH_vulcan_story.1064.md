# The Forge

- **Type:** Event
- **ID:** `STH_vulcan_story.1064`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1064](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1064)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** The Forge (text key `STH_vulcan_story.1064.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vulcanForge` ([image](https://www.stnewhorizons.org/pictures/vulcanForge.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Having narrowed the area provided by the investigation team for the location of the Syrrannite commune, \[Root.GetRulerTitle\] \[Root.GetRulerName\] argues to the Council that a strike now would end the risk of further attacks against by the Syrrannites.

While the loss of life would be regretable, the \[Root.GetRulerTitle\] suggests there may never be a better time to remove the terrorist threat.

## Options (2)

1. Prepare the strike.
2. Violence is unwaranted.

## Option 1 of 2: Prepare the strike.

Button text key: `STH_vulcan_story.1064.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1054](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1054.md) after 7 days
  - Set country flag *"syrranniteBaseAttacked"*

### Triggers events

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1054.md) (`STH_vulcan_story.1054`)

### Flags set

`syrranniteBaseAttacked`

## Option 2 of 2: Violence is unwaranted.

Button text key: `STH_vulcan_story.1064.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1055](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) after 56 days

### Triggers events

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`)

## Triggered By (1)

Events that fire this event:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1063.md) (`STH_vulcan_story.1063`) - via option 1 "Fascinating."

## Triggers (2)

Events this event fires:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1054.md) (`STH_vulcan_story.1054`) - from option 1
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1060.md) (`STH_vulcan_story.1060`)
- depth 4: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1063.md) (`STH_vulcan_story.1063`)
- depth 5: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1064.md) (`STH_vulcan_story.1064`) <- **this event**

## Flags set by this event

`syrranniteBaseAttacked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
