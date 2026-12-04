# \[From.GetName\]

- **Type:** Event
- **ID:** `STH_dominion_story.160`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.160](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** \[From.GetName\] (text key `STH_dominion_story.160.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_the_hundred_2` ([image](https://www.stnewhorizons.org/pictures/theHundred2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

\[From.GetName\] has improved \[From.GetHerHis\] shape shifting skills significantly over \[From.GetHerHis\] time in the \[Root.GetName\]. \[From.GetName\] now feels comfortable enough replicating a typical \[Root.GetSpeciesAdj\]'s appearance.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Change Leader Portrait: Root

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_dominion_story.160.a`

## Triggered By (2)

Events that fire this event:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.150.md) (`STH_dominion_story.150`) - via option 1 "Excellent."
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.151.md) (`STH_dominion_story.151`) - via option 1 "Understood."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.114.md) (`STH_dominion_story.114`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.114.md) (`STH_dominion_story.114`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.150.md) (`STH_dominion_story.150`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.151.md) (`STH_dominion_story.151`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.152.md) (`STH_dominion_story.152`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.153.md) (`STH_dominion_story.153`)
- depth 2: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_dominion_story.160.md) (`STH_dominion_story.160`) <- **this event**
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.154.md) (`STH_dominion_story.154`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
