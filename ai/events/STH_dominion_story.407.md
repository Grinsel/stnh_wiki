# STH_dominion_story.407

- **Type:** Event
- **ID:** `STH_dominion_story.407`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.407](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.407)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"gamma_quadrant_survey_finished"* is set
- **FROM:**
  - Country flag *"jem_hadar_ambush_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"gamma_quadrant_survey_finished"*
- Remove global flag *"gamma_quadrant_survey_started"*
- *Log: "STH_dominion_story.407 - Win"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"jem_hadar_ambush_country"* is set
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: The Gamma Quadrant.
    - Set Situation Locked: **no**
  - Trigger event [STH_dominion_story.410](https://www.stnewhorizons.org/ai/events/STH_dominion_story.410.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Victory against the Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.410.md) (`STH_dominion_story.410`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_dominion_story.407`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.407.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_story.407`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.407.md) <- **this event**
- depth 1: [Victory against the Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.410.md) (`STH_dominion_story.410`)

## Flags set by this event

`gamma_quadrant_survey_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
