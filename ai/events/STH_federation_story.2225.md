# A Voyage In Time

- **Type:** Event
- **ID:** `STH_federation_story.2225`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2225](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2225)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A Voyage In Time (text key `STH_federation_story.2225.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe3` ([image](https://www.stnewhorizons.org/pictures/whaleProbe3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The mission to retrieve the humpback whales has been aborted, after a number of individuals on the ground witnessed a failure in the cloaking units on the \[Root.GetFleetName\]'s shuttlecraft tasked with the duty.

A number of local news channels have picked up the story, with several photographs having been taken.

Not wanting to risk further contamination of the timeline, Captain \[Root.Leader.GetName\] orders the crew of the \[Root.GetFleetName\] to perform the inverse slingshot manoeuvre necessary to return the vessel to the present day.

## Options (1)

1. Prepare to go back to the future.

## Option 1 of 1: Prepare to go back to the future.

Button text key: `STH_federation_story.2225.a`

### Effects

- ***Behind the scenes:***
  - Small Timeline Change: **yes**
  - **Enable special project:**
    - Name: Search For Whales
    - Location: Event Target:TimeTravelStar
    - Owner: Root.Owner
  - **Enable special project:**
    - Name: Search For Whales
    - Location: Event Target:TimeTravelStar
    - Owner: Root.Owner
  - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2223.md) (`STH_federation_story.2223`) - via option 1 "Transport from the enclosure.", option 2 "Transport from the open sea."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`)
- depth 1: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`)
- depth 2: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`)
- depth 3: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2223.md) (`STH_federation_story.2223`)
- depth 4: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2225.md) (`STH_federation_story.2225`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
