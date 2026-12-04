# Aid provided to Planet

- **Type:** Event
- **ID:** `STH_war_story.36`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.36](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.36)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Aid provided to Planet (text key `STH_war_story.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_shoreleave` ([image](https://www.stnewhorizons.org/pictures/shoreleave.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

The aid we were able to provide has greatly helped the colony recover from the attack.

Whilst amongst the colonists' many reports catching a glimpse at the attacking ships, describing giant winged raptors or birds of prey, interesting these reports match up with previous incidents where we were attacked from the shadows.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set country flag *"rom_earth_war_nuke_info_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: New Member Planet
  - **Observation Outpost:**
    - +0.1 Add Mission Progress
  - **If the following is true:**
    - The owner exists
    - **The owner:**
      - **Not:** Is the same as Target "united federation of planets"
  - **Then do:**
    - **The owner:**
      - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"

### Flags set

`rom_earth_war_nuke_info_1`

## Flags set by this event

`rom_earth_war_nuke_info_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
