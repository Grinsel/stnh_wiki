# STH_dominion_story.203

- **Type:** Event
- **ID:** `STH_dominion_story.203`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.203](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.203)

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

- **None of these:**
  - Global flag *"sth_dominion_war_truce_stage_2"* is set
  - Global flag *"sth_gamma_quadrant_1"* is set
  - Global flag *"sth_dominion_war_truce"* is set
- **THIS:**
  - **The owner:**
    - Country flag *"dominionTarget"* is set
- Is Cloaked: **no**
- **FROMFROM:**
  - Star flag *"bajoran_homeworld"* is set
- **FROM:**
  - Star flag *"idran_system"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Timed Fleet Flag:**
  - Flag: Dominion Fleet Target
  - `days = 90`
- **Randomly choose one of:**
  - **40:**
    - *Log: "STH_dominion_story.203 - nothing"*
  - **20:**
    - *Log: "STH_dominion_story.203 - minor"*
    - **The owner:**
      - Trigger event [STH_dominion_story.204](https://www.stnewhorizons.org/ai/events/STH_dominion_story.204.md) after 30 days (random delay up to 10 days)
  - **20:**
    - *Log: "STH_dominion_story.203 - Med"*
    - **The owner:**
      - Trigger event [STH_dominion_story.206](https://www.stnewhorizons.org/ai/events/STH_dominion_story.206.md) after 30 days (random delay up to 20 days)
  - **20:**
    - *Log: "STH_dominion_story.203 - major"*
    - **Modifier:**
      - `factor = 100`
      - **The owner:**
        - Country flag *"ignored_warning_dom"* is set
    - **The owner:**
      - Trigger event [STH_dominion_story.208](https://www.stnewhorizons.org/ai/events/STH_dominion_story.208.md) after 30 days (random delay up to 10 days)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_story.232](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) after 720 days (random delay up to 180 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_wormhole`

## Triggers (4)

Events this event fires:

- [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.204.md) (`STH_dominion_story.204`) - from the event's own effects (not a specific option)
- [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.206.md) (`STH_dominion_story.206`) - from the event's own effects (not a specific option)
- [Vessel destroyed whilst on patrol in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.208.md) (`STH_dominion_story.208`) - from the event's own effects (not a specific option)
- [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`)
- depth 3: [`STH_dominion_story.203`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.203.md) <- **this event**

## Flags set by this event

`dominion_fleet_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
