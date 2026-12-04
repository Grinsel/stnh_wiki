# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.13`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.13](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.13)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1` ([image](https://www.stnewhorizons.org/pictures/theOrbOfProphecy1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

Despite some initial misgivings, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] was convinced to entrust the safety of the Orb of Prophecy to the Kai.

All of \[Root.Owner.Capital.GetName\] celebrates the success of the holy expedition.

## Options (1)

1. Praise the Prophets!

## Option 1 of 1: Praise the Prophets!

Button text key: `STH_bajoran_story.13.a`

### Effects

- ***Behind the scenes:***
  - Set global flag *"orb_of_prophecy_revealed"*
  - **The owner:**
    - Set country flag *"orb_of_prophecy"*
- **The leader:**
  - Gain trait: **Revered**
- **The owner:**
  - Apply modifier **"Orb of Prophecy"** for 36000 days
  - Huge Fixed Influence Reward: **yes**

### Flags set

`orb_of_prophecy`, `orb_of_prophecy_revealed`

## Triggered By (1)

Events that fire this event:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`) - via option 1 "Give the Orb to the Kai."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.13.md) (`STH_bajoran_story.13`) <- **this event**
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.14.md) (`STH_bajoran_story.14`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.15.md) (`STH_bajoran_story.15`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.16.md) (`STH_bajoran_story.16`)

## Flags set by this event

`orb_of_prophecy`, `orb_of_prophecy_revealed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
