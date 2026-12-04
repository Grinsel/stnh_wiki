# Ancient Ruins

- **Type:** Event
- **ID:** `STH_vaadwaur_story.110`
- **Listed in:** [Events > STH_vaadwaur_story](https://www.stnewhorizons.org/ai/events/groups/sth-vaadwaur-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vaadwaur_story&selectedEvent=STH_vaadwaur_story.110](https://www.stnewhorizons.org/events.html?namespace=STH_vaadwaur_story&selectedEvent=STH_vaadwaur_story.110)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_vaadwaur_story` (faction: generic, category: story, 6 events)
- **Title:** Ancient Ruins (text key `STH_vaadwaur_story.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vaadwaurCity` ([image](https://www.stnewhorizons.org/pictures/vaadwaur_city.webp))
- **Source file:** `STH_vaadwaur_story_events.txt`

## Description

Several occupied stasis pods have been unearthed deep beneath in the ruins of \[From.Planet.GetName\], alongside several hangars containing an array of ancient warships.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] suggests studying the pods before awakening the occupants.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vaadwaur_story.110.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
