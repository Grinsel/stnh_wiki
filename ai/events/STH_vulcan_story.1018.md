# Kir'Shara

- **Type:** Event
- **ID:** `STH_vulcan_story.1018`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1018](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Kir'Shara (text key `STH_vulcan_story.1018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

The \[Root.GetName\] investigator \[FromFrom.GetName\], tasked with uncovering the truth of the embassy bombing on \[From.Capital.GetName\] has been arrested by the \[From.GetSpeciesName\] authorities.

Accused of aiding the Syrrannite movement in a terrorist endeavour, \[FromFrom.GetName\] is sentenced to life imprisonment with no chance of parole.

## Options (1)

1. Unacceptable!

## Option 1 of 1: Unacceptable!

Button text key: `STH_vulcan_story.1018.a`

### Effects

- ***Behind the scenes:***
  - Apply opinion modifier *"opinion_syrrannite_interference_vulcan_human"* towards FROM
  - **FROM:**
    - Apply opinion modifier *"opinion_syrrannite_interference_human_vulcan"* towards ROOT
  - **Target "embassyBombInvestigatorFleet":**
    - Set Event Locked: **no**
  - Clear Global Event Target: EmbassyBombInvestigatorFleet
  - Clear Global Event Target: EmbassyBombInvestigator

## Triggered By (1)

Events that fire this event:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1017.md) (`STH_vulcan_story.1017`) - via option 1 "Arrest the intruders."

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
- depth 8: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) (`STH_vulcan_story.1029`)
- depth 9: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1017.md) (`STH_vulcan_story.1017`)
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1018.md) (`STH_vulcan_story.1018`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
