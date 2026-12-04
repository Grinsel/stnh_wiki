# The Forge

- **Type:** Event
- **ID:** `STH_vulcan_story.1010`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1010](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** The Forge (text key `STH_vulcan_story.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vulcanForge` ([image](https://www.stnewhorizons.org/pictures/vulcanForge.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Shortly after arriving at the T'Karath Sanctuary, \[FromFrom.GetName\] meets with a number of Syrrannites who together with Syrran attempt to explain the nature of their movement and how it rejects violence. A young woman named T'Pau is particularly vocal in her defence of the movement.

The debate is interrupted by alarms and the sound of explosions. Looking to the sky, several \[From.GetSpeciesName\] fighters can be seen laying waste to the ground beneath them.

The geomagnetic anomalies of The Forge have reduced their accuracy, but not enough to prevent the deaths of many Syrrannites as they attempted to escape.

Syrran himself is fatally injured, dying shortly after placing his hands on \[FromFrom.GetName\]'s face and muttering 'remember'.

\[FromFrom.GetName\] and T'Pau escape together into the cave network.

## Options (1)

1. Outrageous.

## Option 1 of 1: Outrageous.

Button text key: `STH_vulcan_story.1010.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1011](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1011.md) after 3 days
  - **The source's source:**
    - Gain trait: **Surak's Katra**
  - Trigger event [STH_vulcan_story.1012](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) after 28 days (random delay up to 3 days)

### Triggers events

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1011.md) (`STH_vulcan_story.1011`)
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`)

## Triggered By (1)

Events that fire this event:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) (`STH_vulcan_story.1009`) - via option 1 "Prepare the strike."

## Triggers (2)

Events this event fires:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1011.md) (`STH_vulcan_story.1011`) - from option 1
- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`) - from option 1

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
- depth 9: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1010.md) (`STH_vulcan_story.1010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
