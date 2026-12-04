# STH_control.5

- **Type:** Event
- **ID:** `STH_control.5`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.5](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_control_ai_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Research Station**
    - **None of the following:**
      - **The star system:**
        - Is the same as The root scope -> The capital planet -> The star system
  - Set ship flag *"ai_crisis_research_target_1"*
  - **The orbited body:**
    - Remember this globally as target *"ai_crisis_research_target_1"*
    - Set Carrier Flag: Ai Crisis Research Target 1
- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Research Station**
    - **None of the following:**
      - **The star system:**
        - Is the same as The root scope -> The capital planet -> The star system
    - **None of the following:**
      - **The orbited body:**
        - Is the same as Target "ai crisis research target 1"
  - Set ship flag *"ai_crisis_research_target_2"*
  - **The orbited body:**
    - Remember this globally as target *"ai_crisis_research_target_2"*
    - **The planet:**
      - Set Carrier Flag: Ai Crisis Research Target 2
- ***Behind the scenes:***
  - Trigger event [STH_control.6](https://www.stnewhorizons.org/ai/events/STH_control.6.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Trouble at Research Base](https://www.stnewhorizons.org/ai/events/STH_control.6.md) (`STH_control.6`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md)
- depth 1: [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`)
- depth 2: [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md)
- depth 3: [Control Program](https://www.stnewhorizons.org/ai/events/STH_control.20.md) (`STH_control.20`)
- depth 3: [`STH_control.5`](https://www.stnewhorizons.org/ai/events/STH_control.5.md) <- **this event**
- depth 4: [Trouble at Research Base](https://www.stnewhorizons.org/ai/events/STH_control.6.md) (`STH_control.6`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`)
- depth 3: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`)

## Flags set by this event

`ai_crisis_research_target_1`, `ai_crisis_research_target_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
