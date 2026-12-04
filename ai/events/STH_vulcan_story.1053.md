# Syrrannite Protests

- **Type:** Event
- **ID:** `STH_vulcan_story.1053`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1053](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1053)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Syrrannite Protests (text key `STH_vulcan_story.1053.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Syrrannite protests continue to ramp up across \[Root.Capital.GetName\]. While society is divided in support and opposition to the group the risk of conflict grows from an absurdity to a real threat.

In a victory for the \[Root.GetSpyService\], the location of the Syrrannite commune in the Vulcan's Forge region has been revealed. Several in the administration now argue for a strike to capture or kill the terrorist leadership.

## Options (2)

1. Prepare the strike.
2. Violence is unwaranted.

## Option 1 of 2: Prepare the strike.

Button text key: `STH_vulcan_story.1053.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1054](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1054.md) after 7 days
  - Set country flag *"syrranniteBaseAttacked"*

### Triggers events

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1054.md) (`STH_vulcan_story.1054`)

### Flags set

`syrranniteBaseAttacked`

## Option 2 of 2: Violence is unwaranted.

Button text key: `STH_vulcan_story.1053.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.1055](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) after 56 days

### Triggers events

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`)

## Triggered By (1)

Events that fire this event:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1054.md) (`STH_vulcan_story.1054`) - from option 1
- [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1055.md) (`STH_vulcan_story.1055`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1052.md) (`STH_vulcan_story.1052`)
- depth 4: [Syrrannite Protests](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1053.md) (`STH_vulcan_story.1053`) <- **this event**

## Flags set by this event

`syrranniteBaseAttacked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
