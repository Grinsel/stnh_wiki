# Science team fail to check in

- **Type:** Event
- **ID:** `STH_dominion_story.402`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.402](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.402)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Science team fail to check in (text key `STH_dominion_story.402.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_strangeNewWorld1` ([image](https://www.stnewhorizons.org/pictures/strangeNewWorld1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Our science team on \[gamma_quadrant_survey_planet.GetName\] are now several days overdue in checking in and are failing to answer our requests for an update.

Whilst it is still possible they have suffered equipment failure this is a concerning turn of events, we should prepare to re-route a vessel to check in on them.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Situation:**
  - **Where:**
    - Is Situation Type: The Gamma Quadrant.
  - Set Situation Locked: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Gamma Quadrant Survey Planet
  - Remember this as target *"gamma_quadrant_survey_planet"*

## Options (1)

1. Continue trying to reach them.

## Option 1 of 1: Continue trying to reach them.

Button text key: `STH_dominion_story.402.a`

### Effects

- Trigger event [STH_dominion_story.403](https://www.stnewhorizons.org/ai/events/STH_dominion_story.403.md) after 2 days

### Triggers events

- [Incoming Message!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.403.md) (`STH_dominion_story.403`)

## Triggers (1)

Events this event fires:

- [Incoming Message!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.403.md) (`STH_dominion_story.403`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Science team fail to check in](https://www.stnewhorizons.org/ai/events/STH_dominion_story.402.md) (`STH_dominion_story.402`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Science team fail to check in](https://www.stnewhorizons.org/ai/events/STH_dominion_story.402.md) (`STH_dominion_story.402`) <- **this event**
- depth 1: [Incoming Message!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.403.md) (`STH_dominion_story.403`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
