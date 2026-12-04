# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.3`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_1` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

Months of surveying the Denorios Belt have revealed further clues as to the location of the orb. The same neutrino pulse that was originally tied to the surveyed volume has left a subspace wake on a course leaving the system.

Astrophysicists on \[Root.Capital.GetName\] are rushing to localise the target location.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Add Event Chain Counter:**
  - Event Chain: Orb Of Prophecy Chain
  - Counter: Clues found to the Orb of Prophecy's location.
  - `amount = 1`

## Options (1)

1. Analyse the subspace wake.

## Option 1 of 1: Analyse the subspace wake.

Button text key: `STH_bajoran_story.3.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_story.4](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.4.md) after 35 days (random delay up to 7 days)
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 18`
  - `min = 350`
  - `max = 100000`

### Triggers events

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.4.md) (`STH_bajoran_story.4`)

## Triggers (1)

Events this event fires:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.4.md) (`STH_bajoran_story.4`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`) <- **this event**
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.4.md) (`STH_bajoran_story.4`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `orb_of_prophecy_chain`

- **Title:** none in the data
- **Counters:** `orb_of_prophecy_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1`
- **Source file:** `STH_bajoran_event_chains.txt`
- **Other events referring to it (6):** [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.5.md) (`STH_bajoran_story.5`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.9.md) (`STH_bajoran_story.9`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
