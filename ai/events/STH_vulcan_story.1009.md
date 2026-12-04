# The Forge

- **Type:** Event
- **ID:** `STH_vulcan_story.1009`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1009](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1009)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** The Forge (text key `STH_vulcan_story.1009.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vulcanForge` ([image](https://www.stnewhorizons.org/pictures/vulcanForge.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Our operatives believe that \[FromFrom.GetName\], the \[From.GetSpeciesName\] investigator dispatched to \[Root.GetName\] by the \[From.GetName\] government, has apparently made contact with the leader of the Syrrannite movement and been taken to their commune.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] argues to the Council that a strike now would end the risk of further attacks against by the Syrrannites. While the risk to relations with \[From.Capital.GetName\] should \[FromFrom.GetName\] be killed in the operation are high, there may never be a better time to remove the current threat.

## Options (2)

1. Prepare the strike.
2. Violence is unwarranted.

## Option 1 of 2: Prepare the strike.

Button text key: `STH_vulcan_story.1009.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"syrranniteBaseAttacked"*
  - **The source:**
    - Trigger event [STH_vulcan_story.1010](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1010.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 95`

### Triggers events

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1010.md) (`STH_vulcan_story.1010`)

### Flags set

`syrranniteBaseAttacked`

## Option 2 of 2: Violence is unwarranted.

Button text key: `STH_vulcan_story.1009.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1012](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) after 28 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`)

## Triggered By (1)

Events that fire this event:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) (`STH_vulcan_story.1008`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1010.md) (`STH_vulcan_story.1010`) - from option 1
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`)
- depth 6: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`)
- depth 7: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) (`STH_vulcan_story.1008`)
- depth 8: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) (`STH_vulcan_story.1009`) <- **this event**

## Flags set by this event

`syrranniteBaseAttacked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
