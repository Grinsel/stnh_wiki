# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.7`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.7](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless3` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless3.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

'I hate EVA work', said \[Root.Owner.GetCaptainTitle\] \[FromFrom.GetLeaderName\]'s chief of security over the away team communications link.

'Personally I would have found it far more tolerable if we had actually found what we came for!' \[FromFrom.GetLeaderName\] replied.

It appears that \[orbOfProphecy3Target.GetName\] was another false lead on the hunt for the Orb of Prophecy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Add Event Chain Counter:**
  - Event Chain: Orb Of Prophecy Chain
  - Counter: Clues found to the Orb of Prophecy's location.
  - `amount = 1`

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_bajoran_story.7.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_story.8](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.8.md) after 30 days

### Triggers events

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.8.md) (`STH_bajoran_story.8`)

## Triggers (1)

Events this event fires:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.8.md) (`STH_bajoran_story.8`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`) <- **this event**
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.8.md) (`STH_bajoran_story.8`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `orb_of_prophecy_chain`

- **Title:** none in the data
- **Counters:** `orb_of_prophecy_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1`
- **Source file:** `STH_bajoran_event_chains.txt`
- **Other events referring to it (6):** [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.5.md) (`STH_bajoran_story.5`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.9.md) (`STH_bajoran_story.9`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
