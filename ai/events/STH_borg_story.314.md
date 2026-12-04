# STH_borg_story.314

- **Type:** Event
- **ID:** `STH_borg_story.314`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.314](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.314)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_borg_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - Trigger event [STH_borg_story.312](https://www.stnewhorizons.org/ai/events/STH_borg_story.312.md)

## Triggers (1)

Events this event fires:

- [Flight of the Raven](https://www.stnewhorizons.org/ai/events/STH_borg_story.312.md) (`STH_borg_story.312`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg_story.314`](https://www.stnewhorizons.org/ai/events/STH_borg_story.314.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg_story.314`](https://www.stnewhorizons.org/ai/events/STH_borg_story.314.md) <- **this event**
- depth 1: [Flight of the Raven](https://www.stnewhorizons.org/ai/events/STH_borg_story.312.md) (`STH_borg_story.312`)
- depth 2: [Borg Tactical Update](https://www.stnewhorizons.org/ai/events/STH_borg_story.313.md) (`STH_borg_story.313`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
