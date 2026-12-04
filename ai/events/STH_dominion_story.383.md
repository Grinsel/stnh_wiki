# Minefield Removed

- **Type:** Event
- **ID:** `STH_dominion_story.383`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.383](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.383)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Minefield Removed (text key `STH_dominion_story.383.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `deep_space9_room` ([image](https://www.stnewhorizons.org/pictures/deep_space9_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Our scientists have managed to convert the deflector dish on Terok Nor to act as one giant anti-graviton emitter and disable the self-replicating mines blocking the wormhole.

The resulting explosion is bright enough for even a Vorta to see.

## Trigger Conditions

The event can only fire if:

- Global flag *"bajoran_wormhole_mined"* is set
- **The owner:**
  - Is at war with Target "united federation of planets"
  - **Any Owned Starbase:**
    - **The star system:**
      - Star flag *"bajoran_homeworld"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"dominion_minefield_leader"*
  - +200 Add Experience

## Options (1)

1. The Quadrant is ours!

## Option 1 of 1: The Quadrant is ours!

Button text key: `STH_dominion_story.383.a`

### Effects

- Remove global flag *"bajoran_wormhole_mined"*
- **The owner:**
  - ***Behind the scenes:***
    - **Every Relation:**
      - Trigger event [STH_dominion_story.384](https://www.stnewhorizons.org/ai/events/STH_dominion_story.384.md) after 2 days

### Triggers events

- [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.384.md) (`STH_dominion_story.384`)

## Triggered By (1)

Events that fire this event:

- [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`) - via option 2 "Bring down the mines."

## Triggers (1)

Events this event fires:

- [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.384.md) (`STH_dominion_story.384`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md)
- depth 1: [Defeat at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.381.md) (`STH_dominion_story.381`)
- depth 1: [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`)
- depth 2: [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.383.md) (`STH_dominion_story.383`) <- **this event**
- depth 3: [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.384.md) (`STH_dominion_story.384`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
