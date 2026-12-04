# STH_war_story.13

- **Type:** Event
- **ID:** `STH_war_story.13`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.13](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.13)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"earth_rom_unity_attack_2_ship"*
- Remember this globally as target *"earth_rom_unity_attack_2_ship"*
- **The leader:**
  - +50 Add Experience
  - Set leader flag *"earth_rom_unity_attack_2_leader"*

## Flags set by this event

`earth_rom_unity_attack_2_leader`, `earth_rom_unity_attack_2_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
