# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.121`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.121](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_the_hundred_2` ([image](https://www.stnewhorizons.org/pictures/theHundred2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The \[From.GetName\] has returned an infant Founder to the \[Root.GetName\]!

## Options (2)

1. Perhaps some Solids can be trusted.
2. This changes nothing.

## Option 1 of 2: Perhaps some Solids can be trusted.

Button text key: `STH_dominion_story.121.a`

### Effects

- Add Hundred Return Bonus: **yes**
- Apply opinion modifier *"opinion_returned_changeling"* towards The source

## Option 2 of 2: This changes nothing.

Button text key: `STH_dominion_story.121.b`

### Effects

- Add Hundred Return Bonus: **yes**

## Triggered By (1)

Events that fire this event:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.120.md) (`STH_dominion_story.120`) - via option 1 "Understood"

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.120.md) (`STH_dominion_story.120`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.121.md) (`STH_dominion_story.121`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
