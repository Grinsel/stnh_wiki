# Return to Xindus

- **Type:** Event
- **ID:** `STH_xindi_story.14`
- **Listed in:** [Events > STH_xindi_story](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.14](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_story` (faction: xindi, category: story, 15 events)
- **Title:** Return to Xindus (text key `STH_xindi_story.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindusRemains` ([image](https://www.stnewhorizons.org/pictures/xindusRemains.webp))
- **Source file:** `STH_xindi_story_events.txt`

## Description

The \[From.GetFleetName\] has discovered what appears to be an ancient Xindi-Reptilian solar observatory, intact but in a decaying orbit.

Stabilising the structure and towing it away from the intense heat of the sun, it takes several days for the station to cool enough to be boarded.

The computer core has been almost completely destroyed by the solar radiation, but a cache of files containing televised comedy programmes apparently aimed at Xindi-Reptilian children has surprisingly survived.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_xindi_story.14.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **Any Owned Pop Species:**
      - Species class is **Reptilian**
  - **Then do:**
    - *Increased Xindi-Reptilian happiness for 25 years.*
  - **Every Owned Pop Group:**
    - **Where:**
      - **The species:**
        - Species class is **Reptilian**
    - Apply modifier **"Homeworld Artefacts"** for 25 years
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 6`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
