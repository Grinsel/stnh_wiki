# \[FromFrom.GetName\] Destroyed in Suicide Attack!

- **Type:** Event
- **ID:** `STH_dominion_story.409`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.409](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.409)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** \[FromFrom.GetName\] Destroyed in Suicide Attack! (text key `STH_dominion_story.409.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

As the Chief Engineer brings the damaged nacelle back online and the \[FromFrom.GetName\] prepared to exit the system, the Jem'Hadar launched a last-gasp suicide run against the damage ship, which turns two slowly to avoid the ships . The vessels collide and are destroyed in a firey blast killing all onboard. A fearcesome show of the power and unwavery loyalty of the Jem'Hadar.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"gamma_quadrant_survey_finished"* is set
- Global flag *"gamma_quadrant_survey_started"* is set
- Country flag *"united_federation_of_planets"* is set
- **FROM:**
  - Country flag *"jem_hadar_ambush_country"* is set
- **FromFrom:**
  - Ship flag *"gamma_quadrant_rescue_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_dominion_story.409 - Gamma Ship Boom"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The Gamma Quadrant.
  - Set Situation Flag: Gamma Quadrant Rescue Ship Destroyed
  - Set Situation Locked: **no**

## Options (1)

1. A terrible loss of life.

## Option 1 of 1: A terrible loss of life.

Button text key: `STH_dominion_story.409.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
