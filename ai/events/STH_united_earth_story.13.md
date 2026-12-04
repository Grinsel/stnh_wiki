# STH_united_earth_story.13

- **Type:** Event
- **ID:** `STH_united_earth_story.13`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.13](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_united_earth_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"xindi_probe_destroyed_ignore"*
- **Pick a random country:**
  - **Where:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: Xindi Probe Enemy
  - **Every Owned Ship:**
    - **The fleet:**
      - Destroy Fleet: This
  - Destroy country: yes

## Flags set by this event

`xindi_probe_destroyed_ignore`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
