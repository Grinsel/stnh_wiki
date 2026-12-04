# Enemy Ship Destroyed

- **Type:** Event
- **ID:** `STH_dominion_story.209`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.209](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.209)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Enemy Ship Destroyed (text key `STH_dominion_story.209.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominion_ship` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Our Jem'Hadar fighters have inflicted the ultimate punishment on \[dominion_fleet_target_2.owner.GetName\] for daring to trespass beyond the wormhole and into the domain of the Dominion, the solids will think twice before continuing their advances into the Gamma Quadrant.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Options (2)

1. Victory is Life.
2. Call off the attacks.

## Option 1 of 2: Victory is Life.

Button text key: `STH_dominion_story.209.a`

### Effects

- Gain Energy Credits +50, Minerals +50, Alloys +60
- **Randomly choose one of:**
  - **25:**
    - Small Fixed Deuterium Reward: **yes**
  - **25:**
    - Small Fixed Dilithium Reward: **yes**
  - **25:**
    - Medium Fixed Luxuries Reward: **yes**
  - **25:**
    - Small Fixed Duranium Reward: **yes**

## Option 2 of 2: Call off the attacks.

Button text key: `STH_dominion_story.209.b`

### Effects

- Set global flag *"sth_gamma_quadrant_1"* (2000 days)
- Gain Energy Credits +50, Minerals +50, Alloys +60
- **Randomly choose one of:**
  - **25:**
    - Small Fixed Deuterium Reward: **yes**
  - **25:**
    - Small Fixed Dilithium Reward: **yes**
  - **25:**
    - Medium Fixed Luxuries Reward: **yes**
  - **25:**
    - Small Fixed Duranium Reward: **yes**

### Flags set

`sth_gamma_quadrant_1`

## Triggered By (1)

Events that fire this event:

- [Vessel destroyed whilst on patrol in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.208.md) (`STH_dominion_story.208`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`)
- depth 3: [`STH_dominion_story.203`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.203.md)
- depth 4: [Vessel destroyed whilst on patrol in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.208.md) (`STH_dominion_story.208`)
- depth 5: [Enemy Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.209.md) (`STH_dominion_story.209`) <- **this event**

## Flags set by this event

`sth_gamma_quadrant_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
