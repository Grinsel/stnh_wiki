# Return to Xindus

- **Type:** Event
- **ID:** `STH_xindi_story.15`
- **Listed in:** [Events > STH_xindi_story](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.15](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_story` (faction: xindi, category: story, 15 events)
- **Title:** Return to Xindus (text key `STH_xindi_story.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindusRemains` ([image](https://www.stnewhorizons.org/pictures/xindusRemains.webp))
- **Source file:** `STH_xindi_story_events.txt`

## Description

Few remember much of Xindi-Avian culture following their extinction in the cataclysm, but one myth appears to have some basis in reality.

While the Avians filled the skies, it was said they would land at times to bury their poetry secure in metal caskets.

A number of such caskets have been discovered encased in a five kilometre ball of mud and rock.

The analysis of these ancient writings will take years.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_xindi_story.15.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **Any Owned Pop Species:**
      - Species class is **Avian**
  - **Then do:**
    - *Increased Xindi-Avian happiness for 25 years.*
  - **Every Owned Pop Group:**
    - **Where:**
      - **The species:**
        - Species class is **Avian**
    - Apply modifier **"Homeworld Artefacts"** for 25 years
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 6`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
