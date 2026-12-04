# Aid sent to Khitomer

- **Type:** Event
- **ID:** `STH_klingon_story.2032`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2032](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2032)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Aid sent to Khitomer (text key `STH_klingon_story.2032.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_khitomer1` ([image](https://www.stnewhorizons.org/pictures/KhitomerPlanet.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Chancellor! The combined efforts of our forces and the aid provided from the outsiders have managed to render enough aid to the colony on Khitomer that should mean any lingering damage will not take long to undo. Our thoughts turn to revenge and many in the council chambers would rather focus on reclaiming our honour instead of focusing on the united efforts to save lives. This has been a major event shaping the future of the beta quadrant.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Options (1)

1. Prepare the assistance.

## Option 1 of 1: Prepare the assistance.

Button text key: `STH_klingon_story.2006.a`

### Effects

- **The owner:**
  - Medium Fixed Influence Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Set country flag *"country_dishonoured"* (720 days)

### Flags set

`country_dishonoured`

## Flags set by this event

`country_dishonoured`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
