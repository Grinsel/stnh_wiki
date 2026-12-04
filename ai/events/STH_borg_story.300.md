# STH_borg_story.300

- **Type:** Event
- **ID:** `STH_borg_story.300`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.300](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_borg_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire
- Is AI-controlled
- Is at peace
- Target "elaurian auditorium" exists
- **For any neighboring country where:**
  - Country flag *"elaurian_auditorium"* is set
  - Is not primitive

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
  - **90:**
    - Trigger event [STH_borg_story.301](https://www.stnewhorizons.org/ai/events/STH_borg_story.301.md) after 60 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_borg_story.301`](https://www.stnewhorizons.org/ai/events/STH_borg_story.301.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg_story.300`](https://www.stnewhorizons.org/ai/events/STH_borg_story.300.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg_story.300`](https://www.stnewhorizons.org/ai/events/STH_borg_story.300.md) <- **this event**
- depth 1: [`STH_borg_story.301`](https://www.stnewhorizons.org/ai/events/STH_borg_story.301.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
