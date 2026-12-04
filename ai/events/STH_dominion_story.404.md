# STH_dominion_story.404

- **Type:** Event
- **ID:** `STH_dominion_story.404`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.404](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.404)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"gamma_quadrant_rescue_ship"*
- **The fleet:**
  - **The leader:**
    - Remember this globally as target *"gamma_quadrant_rescue_leader"*
    - Set leader flag *"gamma_quadrant_rescue_leader"*
  - Set fleet flag *"gamma_quadrant_rescue_fleet"*
- Apply modifier **"Rescue Ship"** for 360 days

## Flags set by this event

`gamma_quadrant_rescue_fleet`, `gamma_quadrant_rescue_leader`, `gamma_quadrant_rescue_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
