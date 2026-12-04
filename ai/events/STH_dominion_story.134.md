# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.134`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.134](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.134)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.134.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

This is \[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\]. We have recently recovered what appears to be an infant changeling.

In order to facilitate good relations between our peoples, we will deliver it to a location of your designation.

## Options (2)

1. Perhaps some Solids can be trusted.
2. This changes nothing.

## Option 1 of 2: Perhaps some Solids can be trusted.

Button text key: `STH_dominion_story.134.a`

### Effects

- Apply opinion modifier *"opinion_returned_changeling"* towards The source

## Option 2 of 2: This changes nothing.

Button text key: `STH_dominion_story.134.b`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_dominion_story.135](https://www.stnewhorizons.org/ai/events/STH_dominion_story.135.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`) - via option 4 "You misunderstand, this is our gift..."

## Triggers (1)

Events this event fires:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.135.md) (`STH_dominion_story.135`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.134.md) (`STH_dominion_story.134`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
