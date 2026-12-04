# Embassy Bombing

- **Type:** Event
- **ID:** `STH_vulcan_story.1003`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1003](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Embassy Bombing (text key `STH_vulcan_story.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_earthEmbassyBomb2` ([image](https://www.stnewhorizons.org/pictures/earthEmbassyBomb2.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

\[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\] has formally requested that a team of \[From.GetSpeciesName\] experts be allowed to pursue the investigation into the recent embassy bombing on \[Root.Capital.GetName\].

## Options (2)

1. That would be logical.
2. The \[Root.GetName\] will handle this matter.

## Option 1 of 2: That would be logical.

Button text key: `STH_vulcan_story.1003.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1004](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1004.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 95`

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1004.md) (`STH_vulcan_story.1004`)

## Option 2 of 2: The \[Root.GetName\] will handle this matter.

Button text key: `STH_vulcan_story.1003.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1035](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1035.md) after 28 days (random delay up to 3 days)
  - **The source:**
    - Trigger event [STH_vulcan_story.1034](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1034.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1034.md) (`STH_vulcan_story.1034`)
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1035.md) (`STH_vulcan_story.1035`)

## Triggered By (1)

Events that fire this event:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`) - via option 1 "Approve investigation."

## Triggers (3)

Events this event fires:

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1004.md) (`STH_vulcan_story.1004`) - from option 1
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1034.md) (`STH_vulcan_story.1034`) - from option 2
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1035.md) (`STH_vulcan_story.1035`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1003.md) (`STH_vulcan_story.1003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
