# STH_dominion_story.385

- **Type:** Event
- **ID:** `STH_dominion_story.385`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.385](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.385)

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
  - Is at war with Target "the dominion"
- **FROM:**
  - Country flag *"the_dominion"* is set OR Country flag *"cardassian_union"* is set
  - Is at war with Target "united federation of planets"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [STH_dominion_story.386](https://www.stnewhorizons.org/ai/events/STH_dominion_story.386.md) after 5 days
  - **Target "united federation of planets":**
    - Trigger event [STH_dominion_story.386](https://www.stnewhorizons.org/ai/events/STH_dominion_story.386.md) after 3 days
- **FROM:**
  - Trigger event [STH_dominion_story.387](https://www.stnewhorizons.org/ai/events/STH_dominion_story.387.md) after 2 days
  - **If the following is true:**
    - Has Special Project: Remove the Mines
  - **Then do:**
    - **Abort Special Project:**
      - Type: Remove the Mines
  - **If the following is true:**
    - Has Special Project: Remove the Mines
  - **Then do:**
    - **Abort Special Project:**
      - Type: Remove the Mines

## Triggers (2)

Events this event fires:

- [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.386.md) (`STH_dominion_story.386`) - from the event's own effects (not a specific option)
- [Defeat at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.387.md) (`STH_dominion_story.387`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_dominion_story.385`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.385.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.385`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.385.md) <- **this event**
- depth 1: [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.386.md) (`STH_dominion_story.386`)
- depth 1: [Defeat at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.387.md) (`STH_dominion_story.387`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
