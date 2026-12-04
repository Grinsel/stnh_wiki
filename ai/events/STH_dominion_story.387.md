# Defeat at the Battle of Bajor

- **Type:** Event
- **ID:** `STH_dominion_story.387`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.387](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.387)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Defeat at the Battle of Bajor (text key `STH_dominion_story.387.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Losing control of Bajor is a major setback in our bid for control over the Alpha and Beta Quadrants, we must take the system back and remove those mines.

## Options (1)

1. A crushing defeat.

## Option 1 of 1: A crushing defeat.

Button text key: `STH_dominion_story.387.a`

### Effects

- **If the following is true:**
  - Has Special Project: Remove the Mines
- **Then do:**
  - **Abort Special Project:**
    - Type: Remove the Mines
- **If the following is true:**
  - Has Special Project: Remove the Mines
- **Then do:**
  - **Abort Special Project:**
    - Type: Remove the Mines

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_story.385`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.385.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_dominion_story.385`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.385.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.385`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.385.md)
- depth 1: [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.386.md) (`STH_dominion_story.386`)
- depth 1: [Defeat at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.387.md) (`STH_dominion_story.387`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
