# The Forge

- **Type:** Event
- **ID:** `STH_vulcan_story.1008`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1008](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** The Forge (text key `STH_vulcan_story.1008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vulcanForge` ([image](https://www.stnewhorizons.org/pictures/vulcanForge.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

After taking shelter from an electrical sandstorm with a passing \[From.GetSpeciesName\] pilgrim, \[FromFrom.GetName\] has made a remarkable discovery. While referring to himself initially as Arev, the pilgrim is in fact Syrran, the leader of the Syrrannite movement.

Professing ignorance of the embassy bombing he promises to lead \[FromFrom.GetName\] back to the Syrrannite compound in the T'Karath Sanctuary in order to prove the matter.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.1008.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1009](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) after 28 days (random delay up to 3 days)

### Triggers events

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) (`STH_vulcan_story.1009`)

## Triggered By (1)

Events that fire this event:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) (`STH_vulcan_story.1009`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`)
- depth 6: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`)
- depth 7: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) (`STH_vulcan_story.1008`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
