# story.200

- **Type:** Event
- **ID:** `story.200`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.200](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [story.201](https://www.stnewhorizons.org/ai/events/story.201.md) after 5 days
- **For every country:**
  - **Where:**
    - Country type is **Crystal**
  - Establish Communications No Message: ROOT

## Triggers (1)

Events this event fires:

- [Crystalline Entities](https://www.stnewhorizons.org/ai/events/story.201.md) (`story.201`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`story.200`](https://www.stnewhorizons.org/ai/events/story.200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`story.200`](https://www.stnewhorizons.org/ai/events/story.200.md) <- **this event**
- depth 1: [Crystalline Entities](https://www.stnewhorizons.org/ai/events/story.201.md) (`story.201`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
