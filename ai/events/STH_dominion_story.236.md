# Inbound Science Report

- **Type:** Event
- **ID:** `STH_dominion_story.236`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.236](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.236)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Inbound Science Report (text key `STH_dominion_story.236.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `jungle_room` ([image](https://www.stnewhorizons.org/pictures/jungle_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Science officer \[research_gamma_leader.GetName\] reporting from \[idran_moon_location.GetName\], our small team has deployed to the planet's surface and are investigating the ruins of a long-lost society, the ruins seem to date back thousands of years. The local plant life is extremely dense and we have collected a number of... hold on our motion sensors have just gone off... detecting movement at the edge of camp... \<STATIC.... TRANSMISSION ENDED\>.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"research_gamma_leader"*

## Options (1)

1. We've lost comms with the team.

## Option 1 of 1: We've lost comms with the team.

Button text key: `STH_dominion_story.236.a`

### Effects

- **The owner:**
  - Tiny Fixed Society Reward: **yes**
- **The fleet:**
  - Remember this globally as target *"dominionTrapResearchFleet"*
  - Set fleet flag *"dominionTrapResearchFleet"*
  - Set Event Locked: **yes**
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_dominion_story.240](https://www.stnewhorizons.org/ai/events/STH_dominion_story.240.md) after 10 days

### Triggers events

- [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.240.md) (`STH_dominion_story.240`)

### Flags set

`dominionTrapResearchFleet`

## Triggers (1)

Events this event fires:

- [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.240.md) (`STH_dominion_story.240`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Inbound Science Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.236.md) (`STH_dominion_story.236`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Inbound Science Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.236.md) (`STH_dominion_story.236`) <- **this event**
- depth 1: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.240.md) (`STH_dominion_story.240`)
- depth 2: [Cowards](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) (`STH_dominion_story.239`)

## Flags set by this event

`dominionTrapResearchFleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
