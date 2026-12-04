# STH_federation_story.916

- **Type:** Event
- **ID:** `STH_federation_story.916`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.916](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.916)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_federation_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"wrath_of_khan_fed_ship"*
- Remember this as target *"wrath_of_khan_fed_ship"*
- **The star system:**
  - Remember this as target *"wok_completed_project_system"*
  - **Random System Planet:**
    - Remember this as target *"wok_completed_project_planet"*
- **The leader:**
  - Remember this as target *"wrath_of_khan_fed_leader"*
  - Set leader flag *"wrath_of_khan_fed_leader"*

## Flags set by this event

`wrath_of_khan_fed_leader`, `wrath_of_khan_fed_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
