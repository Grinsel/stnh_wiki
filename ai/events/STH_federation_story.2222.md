# A Voyage In Time

- **Type:** Event
- **ID:** `STH_federation_story.2222`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2222](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2222)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A Voyage In Time (text key `STH_federation_story.2222.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe8` ([image](https://www.stnewhorizons.org/pictures/whaleProbe8.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Captain \[Root.Leader.GetName\] and the crew of the \[Root.GetFleetName\] begin to awaken. The bridge is cloaked in darkness until at last emergency lighting is activated.

'We have arrived successfully at our target time period, 1986 by Earth reckoning', the Science Officer says. The next few hours are spent in a whirl as the crew attempt to locate an appropriate pair of whale specimens.

A number of options are provided, from San Francisco to Greenland.

The \[Root.GetFleetName\] engineering department have jury rigged a primitive visual cloaking device for the vessel and its shuttles, which should help prevent significant alteration to the timeline from unwelcome observation.

## Options (2)

1. Set a course for San Francisco.
2. Set a course for Greenland.

## Option 1 of 2: Set a course for San Francisco.

Button text key: `STH_federation_story.2222.a`

### Effects

- Trigger event [STH_federation_story.2223](https://www.stnewhorizons.org/ai/events/STH_federation_story.2223.md)

### Triggers events

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2223.md) (`STH_federation_story.2223`)

## Option 2 of 2: Set a course for Greenland.

Button text key: `STH_federation_story.2222.b`

### Effects

- Trigger event [STH_federation_story.2230](https://www.stnewhorizons.org/ai/events/STH_federation_story.2230.md)

### Triggers events

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2230.md) (`STH_federation_story.2230`)

## Triggered By (1)

Events that fire this event:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`) - via option 1 "Target: 1986."

## Triggers (2)

Events this event fires:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2223.md) (`STH_federation_story.2223`) - from option 1
- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2230.md) (`STH_federation_story.2230`) - from option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`)
- depth 1: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`)
- depth 2: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
