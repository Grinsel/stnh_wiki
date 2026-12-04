# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.12`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.12](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

Long minutes pass as the crew of the \[Root.GetFleetName\] try to comprehend the actions of \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] as \[Root.Leader.GetSheHe\] plunged into the black hole. Just moments before the Executive Officer would give the order to return to \[Root.Owner.Capital.GetName\], \[Root.GetLeaderName\]'s shuttle reappeared above the event horizon.

'The Prophets rewarded my faith', \[Root.Leader.GetSheHe\] messaged over the communications channel.

'They have given me the Orb to protect. Now let's go home.'

## Options (2)

1. Give the Orb to the Kai.
2. Allow \[Root.GetLeaderName\] to protect the Orb.

## Option 1 of 2: Give the Orb to the Kai.

Button text key: `STH_bajoran_story.12.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_bajoran_story.13](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.13.md) after 10 days
    - **25:**
      - Trigger event [STH_bajoran_story.14](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.14.md) after 10 days
- **The owner:**
  - End event chain: *"orb_of_prophecy_chain"*

### Triggers events

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.13.md) (`STH_bajoran_story.13`)
- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.14.md) (`STH_bajoran_story.14`)

## Option 2 of 2: Allow \[Root.GetLeaderName\] to protect the Orb.

Button text key: `STH_bajoran_story.12.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_bajoran_story.15](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.15.md) after 10 days
    - **50:**
      - Trigger event [STH_bajoran_story.16](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.16.md) after 10 days
- **The owner:**
  - End event chain: *"orb_of_prophecy_chain"*

### Triggers events

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.15.md) (`STH_bajoran_story.15`)
- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.16.md) (`STH_bajoran_story.16`)

## Triggered By (1)

Events that fire this event:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`) - via option 1 "This is a disaster!"

## Triggers (4)

Events this event fires:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.13.md) (`STH_bajoran_story.13`) - from option 1
- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.14.md) (`STH_bajoran_story.14`) - from option 1
- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.15.md) (`STH_bajoran_story.15`) - from option 2
- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.16.md) (`STH_bajoran_story.16`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`) <- **this event**
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.13.md) (`STH_bajoran_story.13`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.14.md) (`STH_bajoran_story.14`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.15.md) (`STH_bajoran_story.15`)
- depth 2: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.16.md) (`STH_bajoran_story.16`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `orb_of_prophecy_chain`

- **Title:** none in the data
- **Counters:** `orb_of_prophecy_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1`
- **Source file:** `STH_bajoran_event_chains.txt`
- **Other events referring to it (6):** [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.5.md) (`STH_bajoran_story.5`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.9.md) (`STH_bajoran_story.9`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
