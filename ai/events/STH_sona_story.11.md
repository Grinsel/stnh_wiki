# Into the field

- **Type:** Event
- **ID:** `STH_sona_story.11`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.11](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.11)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Into the field (text key `STH_sona_story.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_scientists` ([image](https://www.stnewhorizons.org/pictures/baku_scientists.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

\[Leader.GetName\] begins to lead scientists out into the Ba'ku village using the personal cloaking units provided by the Son'a. The Ba'ku appear to be a rural society with very little interest in any form of technology, but on closer inspection, their mental acuity appears to be extremely advanced, it is obvious that there is more to these villagers than first described in the reports the Son'a produced.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Are we sure the Son'a can be trusted?

## Option 1 of 1: Are we sure the Son'a can be trusted?

Button text key: `STH_sona_story.11.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research
- **The source:**
  - +2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
