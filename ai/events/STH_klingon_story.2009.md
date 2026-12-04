# STH_klingon_story.2009

- **Type:** Event
- **ID:** `STH_klingon_story.2009`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2009](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2009)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"rogue_talshiar_agents"* is set
- **Not:** Is In Combat:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Queue Actions:**
  - **Find Closest Planet:**
    - **Trigger:**
      - Id: STH Klingon Story.2009.Trigger.1
      - The owner exists
      - **The owner:**
        - Is Hostile: Root.Owner
    - **Found Planet:**
      - Orbit Planet: THIS

## Triggered By (1)

Events that fire this event:

- [Khitomer: Attack in progress](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2008.md) (`STH_klingon_story.2008`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Khitomer: Attack in progress](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2008.md) (`STH_klingon_story.2008`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer: Attack in progress](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2008.md) (`STH_klingon_story.2008`)
- depth 1: [`STH_klingon_story.2009`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2009.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
