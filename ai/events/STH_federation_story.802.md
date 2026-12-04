# The Mycelial Network

- **Type:** Event
- **ID:** `STH_federation_story.802`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.802](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.802)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Mycelial Network (text key `STH_federation_story.802.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Disaster has apparently struck the \[Root.Fleet.GetName\], as the vessel has ceased responding to hails. The last distress call received from the ship suggests that the Captain and crew have all perished.

## Options (1)

1. Dispatch a team to investigate.

## Option 1 of 1: Dispatch a team to investigate.

Button text key: `STH_federation_story.802.a`

### Effects

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - **Kill leader:**
      - Show Notification: **yes**
- **Enable special project:**
  - Name: Investigate \[spore_drive_ship_tardigrade.Fleet.GetName\]
  - Location: Root
  - Owner: Root.Owner
- **Enable special project:**
  - Name: Investigate \[spore_drive_ship_tardigrade.Fleet.GetName\]
  - Location: Root
  - Owner: Root.Owner

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.801`](https://www.stnewhorizons.org/ai/events/STH_federation_story.801.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_story.801`](https://www.stnewhorizons.org/ai/events/STH_federation_story.801.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.801`](https://www.stnewhorizons.org/ai/events/STH_federation_story.801.md)
- depth 1: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.802.md) (`STH_federation_story.802`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
