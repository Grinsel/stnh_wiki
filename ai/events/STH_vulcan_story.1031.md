# Destroyed Shuttle

- **Type:** Event
- **ID:** `STH_vulcan_story.1031`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1031](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1031)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Destroyed Shuttle (text key `STH_vulcan_story.1031.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vulcanForge` ([image](https://www.stnewhorizons.org/pictures/vulcanForge.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

\[FromFrom.GetName\] has been killed with a number of Syrrannite rebels while attempting to leave \[Root.Capital.GetName\] in a stolen shuttle, vaporised by an orbiting cruiser after refusing to be boarded.

While the \[Root.GetName\] itself was performing a legal operation, relations between \[Root.Capital.GetName\] and \[From.Capital.GetName\] are strained as a result.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.1031.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1020](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1020.md) after 28 days

### Triggers events

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1020.md) (`STH_vulcan_story.1020`)

## Triggered By (1)

Events that fire this event:

- [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1030.md) (`STH_vulcan_story.1030`) - via option 1 "Unacceptable!"

## Triggers (1)

Events this event fires:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1020.md) (`STH_vulcan_story.1020`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)
- depth 4: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1053.md) (`STH_vulcan_story.1053`)
- depth 5: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`)
- depth 6: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1056.md) (`STH_vulcan_story.1056`)
- depth 7: [Civil War](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1022.md) (`STH_vulcan_story.1022`)
- depth 8: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1021.md) (`STH_vulcan_story.1021`)
- depth 9: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1020.md) (`STH_vulcan_story.1020`)
- depth 10: [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1031.md) (`STH_vulcan_story.1031`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
