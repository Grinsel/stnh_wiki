# Victory against the Jem'Hadar

- **Type:** Event
- **ID:** `STH_dominion_story.410`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.410](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.410)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Victory against the Jem'Hadar (text key `STH_dominion_story.410.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_dominionWar2` ([image](https://www.stnewhorizons.org/pictures/dominionWar2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Despite the losses and damage to our fleet, the Jem'Hadar ambush has been defeated and we have recovered the science team.

What is clear is that the Dominion are serious in their threats against our presence in the Gamma Quadrant and many experts are now concerned that they will not stop at the Wormhole.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: The Gamma Quadrant.
  - Set Situation Locked: **no**

## Options (1)

1. We must be prepared.

## Option 1 of 1: We must be prepared.

Button text key: `STH_dominion_story.410.a`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_story.407`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.407.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_dominion_story.407`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.407.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.407`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.407.md)
- depth 1: [Victory against the Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.410.md) (`STH_dominion_story.410`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
