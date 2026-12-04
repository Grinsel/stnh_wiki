# Cowards

- **Type:** Event
- **ID:** `STH_dominion_story.239`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.239](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.239)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Cowards (text key `STH_dominion_story.239.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

It seems the Solids have no desire to challenge us any further and are making no move to rescue their captured companions. Perhaps the message has been delivered.

## Options (1)

1. Execute the Prisoners.

## Option 1 of 1: Execute the Prisoners.

Button text key: `STH_dominion_story.239.a`

### Effects

- ***Behind the scenes:***
  - **Random Galaxy Fleet:**
    - **Where:**
      - Fleet flag *"dominionTrapResearchFleet"* is set
    - **The owner:**
      - Trigger event [STH_dominion_story.239](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) after 1 days
    - Destroy Fleet: THIS

### Triggers events

- [Cowards](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) (`STH_dominion_story.239`)

## Triggered By (2)

Events that fire this event:

- [Cowards](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) (`STH_dominion_story.239`) - via option 1 "Execute the Prisoners."
- [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.240.md) (`STH_dominion_story.240`) - via option 5 "Abandon the scientist to their fate."

## Triggers (1)

Events this event fires:

- [Cowards](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) (`STH_dominion_story.239`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Inbound Science Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.236.md) (`STH_dominion_story.236`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Inbound Science Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.236.md) (`STH_dominion_story.236`)
- depth 1: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.240.md) (`STH_dominion_story.240`)
- depth 2: [Cowards](https://www.stnewhorizons.org/ai/events/STH_dominion_story.239.md) (`STH_dominion_story.239`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
