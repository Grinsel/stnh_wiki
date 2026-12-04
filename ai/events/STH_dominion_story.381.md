# Defeat at the Battle of Bajor

- **Type:** Event
- **ID:** `STH_dominion_story.381`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.381](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.381)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Defeat at the Battle of Bajor (text key `STH_dominion_story.381.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `deep_space9_room` ([image](https://www.stnewhorizons.org/pictures/deep_space9_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

It has been said by many that the key to the Alpha Quadrant is Deep Space Nine and the Bajoran System, for whoever controls these controls the Wormhole.

Our decision to mine the wormhole will keep the Dominion at bay for now, but should they remove the mines their fleets can flood into the Alpha Quadrant.

## Trigger Conditions

The event can only fire if:

- Global flag *"bajoran_wormhole_mined"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 5`
    - **Modifier:**
      - `factor = 100000`
      - Leader flag *"benjaminsisko"* is set
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"jeanlucPicard"* is set
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"kiranerys"* is set
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"milesobrien"* is set
    - **Modifier:**
      - `factor = 10`
      - Leader flag *"rolaren"* is set
  - +150 Add Experience
  - Remember this as target *"ds9_war_leader"*

## Options (1)

1. We must retake Bajor.

## Option 1 of 1: We must retake Bajor.

Button text key: `STH_dominion_story.381.a`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.380`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.380.md)
- depth 1: [Defeat at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.381.md) (`STH_dominion_story.381`) <- **this event**
- depth 1: [Victory at the Battle of Bajor](https://www.stnewhorizons.org/ai/events/STH_dominion_story.382.md) (`STH_dominion_story.382`)
- depth 2: [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.383.md) (`STH_dominion_story.383`)
- depth 3: [Minefield Removed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.384.md) (`STH_dominion_story.384`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
