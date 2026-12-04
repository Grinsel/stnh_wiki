# The Forge

- **Type:** Event
- **ID:** `STH_vulcan_story.1007`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1007](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** The Forge (text key `STH_vulcan_story.1007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vulcanForge` ([image](https://www.stnewhorizons.org/pictures/vulcanForge.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

\[FromFrom.GetName\]'s investigation has led \[FromFrom.GetHerHim\] to the Vulcan's Forge region, where the Syrrannites are known to keep at least one hidden commune.

A vast desert, The Forge is subject to electrical sandstorms and geomagnetic anomalies that interfere with scanning technologies.

Progress through The Forge is slow made more dangerous by the constant threat of Sehlats attack.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.1007.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1008](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) after 28 days (random delay up to 3 days)

### Triggers events

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) (`STH_vulcan_story.1008`)

## Triggered By (1)

Events that fire this event:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`) - via option 1 "Continue the investigation."

## Triggers (1)

Events this event fires:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) (`STH_vulcan_story.1008`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`)
- depth 6: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
