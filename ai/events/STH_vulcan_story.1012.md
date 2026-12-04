# The Forge

- **Type:** Event
- **ID:** `STH_vulcan_story.1012`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1012](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** The Forge (text key `STH_vulcan_story.1012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vulcanForge` ([image](https://www.stnewhorizons.org/pictures/vulcanForge.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[FromFrom.GetName\] has experienced a number of visions following the attack on the Syrranite base.

Learning that Syrran carried the katra or soul of Surak, now transferred to \[FromFrom.GetHerHim\]self, the mental toll is heavy.

T'Pau reveals the underpinning of the Syrrannite faith is the Kir'Shara, an ancient artefact said to contain the complete writings of Surak, thought lost to time.

With the Kir'Shara, T'Pau argues that they can prove the Syrranites' peaceful ways to the \[From.GetName\]. \[FromFrom.GetName\] offers \[FromFrom.GetHerHis\] help to locate the artefact.

## Description variant 2 of 2

Shortly after arriving at the T'Karath Sanctuary, \[FromFrom.GetName\] meets with a number of Syrrannites who together with Syrran attempt to explain the nature of their movement and how it rejects violence. A young woman named T'Pau is particularly vocal in her defence of the movement.

The underpinning of the Syrrannite faith is the Kir'Shara, an ancient artefact said to contain the complete writings of Surak, thought lost to time.

With the Kir'Shara, T'Pau and Arev argue that they can prove their peaceful ways to the \[From.GetName\]. \[FromFrom.GetName\] offers \[FromFrom.GetHerHis\] help to locate the artefact, if it will help conclude the investigation into the embassy bombing.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.1012.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1013](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) after 28 days (random delay up to 3 days)

### Triggers events

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) (`STH_vulcan_story.1013`)

## Triggered By (2)

Events that fire this event:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) (`STH_vulcan_story.1009`) - via option 2 "Violence is unwarranted."
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1010.md) (`STH_vulcan_story.1010`) - via option 1 "Outrageous."

## Triggers (1)

Events this event fires:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) (`STH_vulcan_story.1013`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 9.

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
- depth 9: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
