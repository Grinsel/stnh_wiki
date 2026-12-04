# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.16`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.16](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.16)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1` ([image](https://www.stnewhorizons.org/pictures/theOrbOfProphecy1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has been granted permanent custodianship of the Orb of Prophecy.

While all of \[Root.Owner.Capital.GetName\] celebrates the success of the holy expedition, many protest the apparent disrespect to the Kai made by \[Root.GetLeaderName\] in \[Root.Leader.GetHerHis\] refusal to allow the Orb of Prophecy to sit with the other Orbs.

While the protests have yet to turn violent, it is clear the situation will not be forgotten any time soon.

## Options (1)

1. Prophets guide us!

## Option 1 of 1: Prophets guide us!

Button text key: `STH_bajoran_story.16.a`

### Effects

- Set global flag *"orb_of_prophecy_revealed"*
- **The leader:**
  - Gain trait: **Orb Custodian**
  - Set leader flag *"orb_of_prophecy_custodian"*
- **The owner:**
  - Apply modifier **"Orb of Prophecy"** for 36000 days
  - **The leader:**
    - Gain trait: **Reviled**

### Flags set

`orb_of_prophecy_custodian`, `orb_of_prophecy_revealed`

## Triggered By (1)

Events that fire this event:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`) - via option 2 "Allow \[Root.GetLeaderName\] to protect the Orb."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.13.md) (`STH_bajoran_story.13`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.14.md) (`STH_bajoran_story.14`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.15.md) (`STH_bajoran_story.15`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.16.md) (`STH_bajoran_story.16`) <- **this event**

## Flags set by this event

`orb_of_prophecy_custodian`, `orb_of_prophecy_revealed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
