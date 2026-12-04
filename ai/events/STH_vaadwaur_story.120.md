# STH_vaadwaur_story.120

- **Type:** Event
- **ID:** `STH_vaadwaur_story.120`
- **Listed in:** [Events > STH_vaadwaur_story](https://www.stnewhorizons.org/ai/events/groups/sth-vaadwaur-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vaadwaur_story&selectedEvent=STH_vaadwaur_story.120](https://www.stnewhorizons.org/events.html?namespace=STH_vaadwaur_story&selectedEvent=STH_vaadwaur_story.120)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_vaadwaur_story` (faction: generic, category: story, 6 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_vaadwaur_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**
- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_vaadwaur_story.121](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.121.md)
  - **50:**
    - Trigger event [STH_vaadwaur_story.122](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.122.md)
  - **50:**
    - Trigger event [STH_vaadwaur_story.123](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.123.md)
- **The source:**
  - **The planet:**
    - **The star system:**
      - Set Vaadwaur Planet Names: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**
  - Expire Site Event: STH Vaadwaur Story.120

## Triggers (3)

Events this event fires:

- [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.121.md) (`STH_vaadwaur_story.121`) - from the event's own effects (not a specific option)
- [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.122.md) (`STH_vaadwaur_story.122`) - from the event's own effects (not a specific option)
- [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.123.md) (`STH_vaadwaur_story.123`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_vaadwaur_story.120`](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.120.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_vaadwaur_story.120`](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.120.md) <- **this event**
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.121.md) (`STH_vaadwaur_story.121`)
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.122.md) (`STH_vaadwaur_story.122`)
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.123.md) (`STH_vaadwaur_story.123`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
