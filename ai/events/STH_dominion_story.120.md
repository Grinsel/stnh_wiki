# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.120`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.120](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

\[changeling_empire.GetName\] acknowledges and welcomes your actions on this matter.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Changeling Empire: **yes**
  - Remember this as target *"changeling_empire"*

## Options (1)

1. Understood

## Option 1 of 1: Understood

Button text key: `STH_dominion_story.120.a`

### Effects

- ***Behind the scenes:***
  - **Target "changeling empire":**
    - Trigger event [STH_dominion_story.121](https://www.stnewhorizons.org/ai/events/STH_dominion_story.121.md) after 1 days

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.121.md) (`STH_dominion_story.121`)

## Triggered By (1)

Events that fire this event:

- [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`) - via option 2 "Return the changeling to the \[changeling_empire.GetName\]."

## Triggers (1)

Events this event fires:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.121.md) (`STH_dominion_story.121`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.120.md) (`STH_dominion_story.120`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
