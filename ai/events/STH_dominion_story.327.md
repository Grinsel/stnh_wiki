# STH_dominion_story.327

- **Type:** Event
- **ID:** `STH_dominion_story.327`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.327](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.327)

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

- Global flag *"move_to_cardassia_enabled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Cardassia
  - Remember this as target *"planet_cardassia_war_loc"*
  - Remember this as target *"founders_planet_target"*
- **For every owned fleet:**
  - **Where:**
    - Fleet flag *"dominion_invasion_fleet"* is set
  - Set Location: Event Target:Planet Cardassia War Loc
  - *Log: "\[THIS.GetName\] moved to cardassia"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
