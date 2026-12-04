# Enemy Ship Ambushed

- **Type:** Event
- **ID:** `STH_dominion_story.207`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.207](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Enemy Ship Ambushed (text key `STH_dominion_story.207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominion_ship` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Our Jem'Hadar fighters were able to inflict major damage against the ships from the \[dominion_fleet_target_2.owner.GetName\] as part of a hit and run attack against their fleets bordering our space. As per the plan we left the ship intact and with survivors to ensure the message that the Gamma Quadrant is off limits.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Options (2)

1. Continue the attacks.
2. Call off the attacks.

## Option 1 of 2: Continue the attacks.

Button text key: `STH_dominion_story.207.a`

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

Button text key: `STH_dominion_story.207.b`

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

- [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.206.md) (`STH_dominion_story.206`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`)
- depth 3: [`STH_dominion_story.203`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.203.md)
- depth 4: [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.206.md) (`STH_dominion_story.206`)
- depth 5: [Enemy Ship Ambushed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.207.md) (`STH_dominion_story.207`) <- **this event**

## Flags set by this event

`sth_gamma_quadrant_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
