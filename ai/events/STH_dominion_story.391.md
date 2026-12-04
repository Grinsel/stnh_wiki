# Cardassia United against the Dominion

- **Type:** Event
- **ID:** `STH_dominion_story.391`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.391](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.391)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Cardassia United against the Dominion (text key `STH_dominion_story.391.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

It appears that the Dominion has finally pushed the sleeping giants in the Cardassian military into action, their treatment of Cardassian citizens and the fall from grace in the eyes of the Founders was too much of an insult to bear, with the Union ridding itself of the Dominion control and declaring war.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Apply opinion modifier *"opinion_large_boost"* towards Target "cardassian union"
- **Target "cardassian union":**
  - Apply opinion modifier *"opinion_large_boost"* towards Target "united federation of planets"

## Triggered By (1)

Events that fire this event:

- [A second class Cardassia?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.390.md) (`STH_dominion_story.390`) - via option 1 "Cardassia will Fight."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A second class Cardassia?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.390.md) (`STH_dominion_story.390`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A second class Cardassia?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.390.md) (`STH_dominion_story.390`)
- depth 1: [Cardassia United against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.391.md) (`STH_dominion_story.391`) <- **this event**
- depth 1: [Cardassia Rebels against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.392.md) (`STH_dominion_story.392`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
