# Return to Xindus

- **Type:** Event
- **ID:** `STH_xindi_story.11`
- **Listed in:** [Events > STH_xindi_story](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.11](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_story` (faction: xindi, category: story, 15 events)
- **Title:** Return to Xindus (text key `STH_xindi_story.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindusRemains` ([image](https://www.stnewhorizons.org/pictures/xindusRemains.webp))
- **Source file:** `STH_xindi_story_events.txt`

## Description

The \[From.GetFleetName\] has discovered the wreckage of an ancient Xindi-Arboreal orbital habitat.

While the structure is completely unsalvageable, several containers have been recovered intact from the habitat's secure storage.

Inside were a number of paper documents relating to real estate ownership, marriage and initiation medal designs among the Xindi-Arboreal population.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_xindi_story.11.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **Any Owned Pop Species:**
      - Species class is **Arboreal**
  - **Then do:**
    - *Increased Xindi-Arboreal happiness for 25 years.*
  - **Every Owned Pop Group:**
    - **Where:**
      - **The species:**
        - Species class is **Arboreal**
    - Apply modifier **"Homeworld Artefacts"** for 25 years
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 6`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
