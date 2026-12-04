# A Voyage In Time

- **Type:** Event
- **ID:** `STH_federation_story.2231`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2231](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2231)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A Voyage In Time (text key `STH_federation_story.2231.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe6` ([image](https://www.stnewhorizons.org/pictures/whaleProbe6.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The transporter cycle completes and the cargo bays of the \[Root.GetFleetName\] have been filled with a pair of humpback whales. The operation to retrieve them having succeeded without issue.

Captain \[Root.Leader.GetName\] orders the crew to prepare for the inverse slingshot manoeuvre to return the vessel to the present day.

## Options (1)

1. Prepare to go back to the future.

## Option 1 of 1: Prepare to go back to the future.

Button text key: `STH_federation_story.2231.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.2226](https://www.stnewhorizons.org/ai/events/STH_federation_story.2226.md)

### Triggers events

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2226.md) (`STH_federation_story.2226`)

## Triggered By (1)

Events that fire this event:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2230.md) (`STH_federation_story.2230`) - via option 1 "Transport immediately.", option 2 "Transport after the whaling vessel has departed."

## Triggers (1)

Events this event fires:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2226.md) (`STH_federation_story.2226`) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`)
- depth 1: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`)
- depth 2: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`)
- depth 3: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2230.md) (`STH_federation_story.2230`)
- depth 4: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2231.md) (`STH_federation_story.2231`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
