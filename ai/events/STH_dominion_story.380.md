# STH_dominion_story.380

- **Type:** Event
- **ID:** `STH_dominion_story.380`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.380](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.380)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"bajoran_wormhole_mined"* is set
- The star system exists
- **The star system:**
  - Star flag *"bajoran_homeworld"* is set
- **The owner:**
  - Is at war with Target "united federation of planets"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [STH_dominion_story.382](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) after 60 days
- **FROM:**
  - Trigger event [STH_dominion_story.381](https://www.stnewhorizons.org/ai/events/STH_dominion_story.381.md) after 6 days
  - **If the following is true:**
    - The overlord exists
  - **Then do:**
    - **The overlord:**
      - Trigger event [STH_dominion_story.381](https://www.stnewhorizons.org/ai/events/STH_dominion_story.381.md) after 6 days
- **Target "united federation of planets":**
  - Trigger event [STH_dominion_story.381](https://www.stnewhorizons.org/ai/events/STH_dominion_story.381.md) after 6 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_starbase_transfer`

## Triggers (2)

Events this event fires:

- [Defeat at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.381.md) (`STH_dominion_story.381`) - from the event's own effects (not a specific option)
- [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md) <- **this event**
- depth 1: [Defeat at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.381.md) (`STH_dominion_story.381`)
- depth 1: [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`)
- depth 2: [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.383.md) (`STH_dominion_story.383`)
- depth 3: [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.384.md) (`STH_dominion_story.384`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
