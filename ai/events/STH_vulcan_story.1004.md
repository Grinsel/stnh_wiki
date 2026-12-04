# Embassy Bombing

- **Type:** Event
- **ID:** `STH_vulcan_story.1004`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1004](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Embassy Bombing (text key `STH_vulcan_story.1004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_earthEmbassyBomb2` ([image](https://www.stnewhorizons.org/pictures/earthEmbassyBomb2.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The \[From.GetName\] has formally approved \[Root.Capital.GetName\]'s request to dispatch a team of experts to investigate the recent embassy bombing on \[From.Capital.GetName\].

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.1004.a`

### Effects

- **Enable special project:**
  - Name: Embassy Bombing
  - Owner: Root
  - Location: Root.From.Capital Scope

## Triggered By (1)

Events that fire this event:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1003.md) (`STH_vulcan_story.1003`) - via option 1 "That would be logical."

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1003.md) (`STH_vulcan_story.1003`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1004.md) (`STH_vulcan_story.1004`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
