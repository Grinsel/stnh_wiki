# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.11`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.11](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.11)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

Disaster has struck the search for the Orb of Prophecy. While initially elated to find compelling evidence that the Orb did indeed arrive in the \[orbOfProphecy5Target.GetName\] system, the crew of the \[Root.GetFleetName\] soon turned to despair after refined measurements proved the Orb had fallen beneath the event horizon.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] appeared particularly affected by the revelation, until \[Root.Leader.GetSheHe\] froze in thought for several minutes on the bridge. Awakening as if from a daze, \[Root.Leader.GetSheHe\] muttered 'I know what must be done' before leaving in a shuttle.

Protests from the crew of the \[Root.GetFleetName\] were left unanswered as the shuttle plunged deep beneath the event horizon of the black hole...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Orb Of Prophecy Chain
    - Counter: Clues found to the Orb of Prophecy's location.
    - `amount = 1`

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_bajoran_story.11.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_story.12](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) after 5 days

### Triggers events

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`)

## Triggers (1)

Events this event fires:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`) <- **this event**
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`)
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
- **Other events referring to it (6):** [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.5.md) (`STH_bajoran_story.5`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.9.md) (`STH_bajoran_story.9`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
