# A Voyage In Time

- **Type:** Event
- **ID:** `STH_federation_story.2232`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2232](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2232)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A Voyage In Time (text key `STH_federation_story.2232.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe3` ([image](https://www.stnewhorizons.org/pictures/whaleProbe3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The transporter cycle completes and the cargo bays of the \[Root.GetFleetName\] have been filled with a pair of humpback whales. The operation to retrieve them having succeeded without issue.

Captain \[Root.Leader.GetName\] orders the crew to prepare for the inverse slingshot manoeuvre to return the vessel to the present day.

As the \[Root.GetFleetName\] approaches Sol at high warp, the extra mass of the humpbacks appears to have not been factored into the slingshot vector calculations. The Science Officer and Helmsman attempt to compensate, but it's too late. A fluctuation in the ship's warp bubble interacts violently with Sol's gravity well, and the \[Root.GetFleetName\] is torn apart.

All aboard are killed.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_federation_story.2232.a`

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
- **Kill leader:**
  - Show Notification: **no**
- Set Event Locked: **no**
- Delete Fleet: This

## Triggered By (1)

Events that fire this event:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2230.md) (`STH_federation_story.2230`) - via option 1 "Transport immediately.", option 2 "Transport after the whaling vessel has departed."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`)
- depth 1: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`)
- depth 2: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`)
- depth 3: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2230.md) (`STH_federation_story.2230`)
- depth 4: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2232.md) (`STH_federation_story.2232`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
