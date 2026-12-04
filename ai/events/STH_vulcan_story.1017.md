# Kir'Shara

- **Type:** Event
- **ID:** `STH_vulcan_story.1017`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1017](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Kir'Shara (text key `STH_vulcan_story.1017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Despite ample security in the Council Chambers, the Syrranite known as T'Pau infiltrated and took hostage the Councillors present. With her, the \[From.GetSpeciesName\] investigator \[FromFrom.GetName\], now apparently an advocate of the Syrranites.

Presenting the Kir'Shara and the Syrrannites claims of innocence, many were awed by the presence of the artefact.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] reacted with uncharacteristic anger and attempted to destroy the artefact and kill T'Pau and \[FromFrom.GetName\] in the process.

Stopped by a number of other Councillors, \[Root.GetRulerName\] argues that the T'Pau and \[FromFrom.GetName\] should be arrested immediately.

## Description variant 2 of 2

Despite ample security in the Council Chambers, the Syrranites known as Arev and T'Pau infiltrated and took hostage the Councillors present. With them, the \[From.GetSpeciesName\] investigator \[FromFrom.GetName\], now apparently an advocate of the Syrranites.

Presenting the Kir'Shara and the Syrrannites claims of innocence, many were awed by the presence of the artefact.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] reacted with uncharacteristic anger and attempted to destroy the artefact and kill the Syrranites and \[FromFrom.GetName\] in the process.

Stopped by a number of other Councillors, \[Root.GetRulerName\] argues that the Syrranites and \[FromFrom.GetName\] should be arrested immediately.

## Options (2)

1. Arrest the intruders.
2. Hear the Syrrannites out.

## Option 1 of 2: Arrest the intruders.

Button text key: `STH_vulcan_story.1017.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1019](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1019.md) after 3 days
  - **The source:**
    - Trigger event [STH_vulcan_story.1018](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1018.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1018.md) (`STH_vulcan_story.1018`)
- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1019.md) (`STH_vulcan_story.1019`)

## Option 2 of 2: Hear the Syrrannites out.

Button text key: `STH_vulcan_story.1017.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1029](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) after 3 days
  - **The source:**
    - Trigger event [STH_vulcan_story.1028](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1028.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 95`

### Triggers events

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1028.md) (`STH_vulcan_story.1028`)
- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) (`STH_vulcan_story.1029`)

## Triggered By (1)

Events that fire this event:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1016.md) (`STH_vulcan_story.1016`) - via option 1 "Interesting."

## Triggers (4)

Events this event fires:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1018.md) (`STH_vulcan_story.1018`) - from option 1
- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1019.md) (`STH_vulcan_story.1019`) - from option 1
- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1028.md) (`STH_vulcan_story.1028`) - from option 2
- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1029.md) (`STH_vulcan_story.1029`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 9.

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
- depth 9: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1017.md) (`STH_vulcan_story.1017`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
