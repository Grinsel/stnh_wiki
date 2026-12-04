# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.153`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.153](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.153)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.153.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am \[changeling_leader.GetName\] - the 'changeling' your scientists have recently prodded along to sentience. While I am grateful to the \[Root.GetSpeciesName\] people for having taught me how to master my shapeshifting abilities, I feel it is now time for me to return to my own people. The \[changeling_empire.GetName\] will return me to my home.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Changeling Empire: **yes**
  - Remember this as target *"changeling_empire"*
  - Create Changeling Leader: **yes**
  - ***Behind the scenes:***
    - Trigger event [STH_dominion_story.154](https://www.stnewhorizons.org/ai/events/STH_dominion_story.154.md) after 2 days

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_dominion_story.153.a`

## Triggered By (1)

Events that fire this event:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.114.md) (`STH_dominion_story.114`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.154.md) (`STH_dominion_story.154`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.114.md) (`STH_dominion_story.114`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.114.md) (`STH_dominion_story.114`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.150.md) (`STH_dominion_story.150`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.151.md) (`STH_dominion_story.151`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.152.md) (`STH_dominion_story.152`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.153.md) (`STH_dominion_story.153`) <- **this event**
- depth 2: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_dominion_story.160.md) (`STH_dominion_story.160`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.154.md) (`STH_dominion_story.154`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
