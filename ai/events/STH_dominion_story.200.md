# STH_dominion_story.200

- **Type:** Event
- **ID:** `STH_dominion_story.200`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.200](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.200)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "the dominion" exists
- **Not:** Global flag *"sth_gamma_quadrant_1"* is set
- **THIS:**
  - **The owner:**
    - Country flag *"alpha_beta_empire"* is set
    - Is player-controlled
- **THIS:**
  - **The owner:**
    - **Not:** Country flag *"dominion_target_uncovered"* is set
- **The source's source:**
  - Star flag *"bajoran_homeworld"* is set
- **FROM:**
  - Star flag *"idran_system"* is set
- **None of the following:**
  - **For any country where:**
    - Country flag *"the_dominion"* is set
    - Country flag *"wormhole_target_set"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_gamma_quadrant_1"*
- Set global flag *"sth_gamma_quadrant_1"*
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.201](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) after 10 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_wormhole`

## Triggers (1)

Events this event fires:

- [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md) <- **this event**
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Review Incursion Policy](https://www.stnewhorizons.org/ai/events/STH_dominion_story.202.md) (`STH_dominion_story.202`)
- depth 2: [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`)
- depth 3: [New data from the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.233.md) (`STH_dominion_story.233`)
- depth 4: [No sign of the Alpha Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.234.md) (`STH_dominion_story.234`)
- depth 3: [`STH_dominion_story.203`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.203.md)
- depth 4: [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.204.md) (`STH_dominion_story.204`)
- depth 4: [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.206.md) (`STH_dominion_story.206`)
- depth 4: [Vessel destroyed whilst on patrol in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.208.md) (`STH_dominion_story.208`)
- depth 5: [Enemy Ship Ambushed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.205.md) (`STH_dominion_story.205`)
- depth 5: [Numerous ships missing or damaged in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.210.md) (`STH_dominion_story.210`)
- depth 5: [Enemy Ship Ambushed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.207.md) (`STH_dominion_story.207`)
- depth 5: [Enemy Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.209.md) (`STH_dominion_story.209`)

## Flags set by this event

`sth_gamma_quadrant_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
