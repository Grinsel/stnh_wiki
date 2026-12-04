# STH_undine_story.2500

- **Type:** Event
- **ID:** `STH_undine_story.2500`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2500](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **30:**
  - **70:**
    - Trigger event [STH_undine_story.2501](https://www.stnewhorizons.org/ai/events/STH_undine_story.2501.md) after 30 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [Fluidic Parasites detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2501.md) (`STH_undine_story.2501`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_undine_story.2500`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2500.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_story.2500`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2500.md) <- **this event**
- depth 1: [Fluidic Parasites detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2501.md) (`STH_undine_story.2501`)
- depth 2: [`STH_undine_story.2503`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2503.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
