# Return to Xindus

- **Type:** Event
- **ID:** `STH_xindi_story.13`
- **Listed in:** [Events > STH_xindi_story](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.13](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_story` (faction: xindi, category: story, 15 events)
- **Title:** Return to Xindus (text key `STH_xindi_story.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindusRemains` ([image](https://www.stnewhorizons.org/pictures/xindusRemains.webp))
- **Source file:** `STH_xindi_story_events.txt`

## Description

The Ro Phan Ain mountains once marked the boundary of the Xindi-Primate nation of Elavu and the Xindi-Reptilian nation of Lssan. Heavily fortified by the Primates, natural duranium deposits made the string of subterranean bases beneath the range almost impervious to attack.

One such base has been discovered intact on one of the larger fragments of Xindus.

While the garrison appears to have died shortly after the cataclysm, they each made a number of video recordings detailing their personal lives and family histories, in what they considered to be the slim hope that alien archeologists might uncover them.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_xindi_story.13.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **Any Owned Pop Species:**
      - Species class is **Mammalian**
  - **Then do:**
    - *Increased Xindi-Primate happiness for 25 years.*
  - **Every Owned Pop Group:**
    - **Where:**
      - **The species:**
        - Species class is **Mammalian**
    - Apply modifier **"Homeworld Artefacts"** for 25 years
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 6`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
