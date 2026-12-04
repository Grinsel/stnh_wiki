# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.64`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.64](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.64)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.64.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless11` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless11.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

It has been several weeks since the expedition force under \[Root.GetLeaderName\] signalled the Imperial Fleet that they had failed in their quest to find the Sword of Kahless. Several weeks since the confrontation in the Hur'q treasure vault.

\[Root.GetLeaderName\] held fate of the Empire in hands weighed by the competing wills of the Combat Engineer and the Loremaster.

Seeing how quickly their own expedition was turn on each other for the glory of the Sword, \[Root.GetLeaderName\] made a decision no Klingon should ever have to have made.

Convincing the expedition first by argument, and where that failed by combat, \[Root.GetLeaderName\] drew vows from all remaining. The Sword would be buried again, transporters set to beam it to a random location beneath \[From.From.GetName\].

All agreed to accept the burden of shame the expedition failure would draw, if it meant the survival of the Empire.

## Options (1)

1. It is better this way. For the Empire!

## Option 1 of 1: It is better this way. For the Empire!

Button text key: `STH_klingon_story.64.a`

### Effects

- ***Behind the scenes:***
- Large Fixed Influence Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- **Gain monthly resources (scaled):**
  - Resource: Engineering Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`

## Triggered By (1)

Events that fire this event:

- [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`) - via option 3 "For the good of the Empire!"

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.52.md) (`STH_klingon_story.52`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.60.md) (`STH_klingon_story.60`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.61.md) (`STH_klingon_story.61`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.62.md) (`STH_klingon_story.62`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.63.md) (`STH_klingon_story.63`)
- depth 1: [The Sword of Kahless](https://www.stnewhorizons.org/ai/events/STH_klingon_story.64.md) (`STH_klingon_story.64`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
