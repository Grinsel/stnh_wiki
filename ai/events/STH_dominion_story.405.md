# The Jem'Hadar

- **Type:** Event
- **ID:** `STH_dominion_story.405`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.405](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.405)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Jem'Hadar (text key `STH_dominion_story.405.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar1` ([image](https://www.stnewhorizons.org/pictures/dominionWar1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Arriving at \[gamma_quadrant_survey_planet.GetName\] the \[gamma_quadrant_rescue_ship.GetName\] begins to search for the missing science team, aware that at any moment the Jem'Hadar could bear down on them.

Just as \[gamma_quadrant_rescue_leader.GetName\] is about to give the order to head out, the team is found, having escaped from their capturers and on the run.

Beaming the crew back to their ship \[gamma_quadrant_rescue_leader.GetName\] gives the order for them to retreat, just as a fleet of Jem'Hadar attack ships enters the system.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: The Gamma Quadrant.
  - Set Situation Locked: **no**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Gamma Quadrant Survey Planet
  - Remember this as target *"gamma_quadrant_survey_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"location_planet_bajor"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"gamma_quadrant_rescue_leader"* is set
  - Remember this as target *"gamma_quadrant_rescue_leader"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"gamma_quadrant_rescue_ship"* is set
  - Remember this as target *"gamma_quadrant_rescue_ship"*

## Options (1)

1. Continue trying to reach them.

## Option 1 of 1: Continue trying to reach them.

Button text key: `STH_dominion_story.402.a`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gamma_quadrant_survey_fleet"* is set
  - Set Event Locked: **no**
  - **The leader:**
    - +120 Add Experience
  - Set Location: Event Target:Location Planet Bajor
- Trigger event [STH_dominion_story.406](https://www.stnewhorizons.org/ai/events/STH_dominion_story.406.md) after 2 days

### Triggers events

- [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.406.md) (`STH_dominion_story.406`)

## Triggers (1)

Events this event fires:

- [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.406.md) (`STH_dominion_story.406`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.405.md) (`STH_dominion_story.405`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.405.md) (`STH_dominion_story.405`) <- **this event**
- depth 1: [The Jem'Hadar](https://www.stnewhorizons.org/ai/events/STH_dominion_story.406.md) (`STH_dominion_story.406`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
