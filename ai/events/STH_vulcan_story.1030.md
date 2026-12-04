# Destroyed Shuttle

- **Type:** Event
- **ID:** `STH_vulcan_story.1030`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1030](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Destroyed Shuttle (text key `STH_vulcan_story.1030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vulcanForge` ([image](https://www.stnewhorizons.org/pictures/vulcanForge.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

\[FromFrom.GetName\] has been killed while attempting to leave \[From.Capital.GetName\] in a stolen shuttle, vaporised by an orbiting cruiser after refusing to be boarded.

Carrying the Kir'Shara, the destruction of this ancient artefact is of immeasurable loss. While the \[From.GetName\] itself claims it was performing a legal operation, relations between \[Root.Capital.GetName\] and \[From.Capital.GetName\] are strained as a result.

## Options (1)

1. Unacceptable!

## Option 1 of 1: Unacceptable!

Button text key: `STH_vulcan_story.1030.a`

### Effects

- ***Behind the scenes:***
  - **Target "embassyBombInvestigatorFleet":**
    - Set Event Locked: **no**
  - **Target "embassyBombInvestigator":**
    - **Kill leader:**
      - Show Notification: **no**
  - Clear Global Event Target: EmbassyBombInvestigatorFleet
  - Clear Global Event Target: EmbassyBombInvestigator
  - **The source:**
    - Trigger event [STH_vulcan_story.1031](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1031.md) after 3 days

### Triggers events

- [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1031.md) (`STH_vulcan_story.1031`)

## Triggered By (1)

Events that fire this event:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) (`STH_vulcan_story.1013`) - via option 2 "Take the Kir'Shara to \[Root.Capital.GetName\]."

## Triggers (1)

Events this event fires:

- [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1031.md) (`STH_vulcan_story.1031`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`)
- depth 6: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`)
- depth 7: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) (`STH_vulcan_story.1008`)
- depth 8: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) (`STH_vulcan_story.1009`)
- depth 9: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`)
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) (`STH_vulcan_story.1013`)
- depth 11: [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1030.md) (`STH_vulcan_story.1030`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
