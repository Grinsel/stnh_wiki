# Khitomer: Further damage done

- **Type:** Event
- **ID:** `STH_klingon_story.2021`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2021](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer: Further damage done (text key `STH_klingon_story.2021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our efforts to help have failed to provide sufficient help to those on the planet's surface, the damage done to the infrastructure was worse than our initial scans unveiled and our plans to help have only made a bad situation worse. The Klingons have reacted poorly to this news and we have failed to secure the boost to our relationship that many back home hoped for.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - +5 Add Planet Devastation

## Options (1)

1. Disappointing.

## Option 1 of 1: Disappointing.

Button text key: `STH_klingon_story.2021.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Apply opinion modifier *"opinion_concerned"* towards Target "rescueCountry"
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_concerned"* towards Target "rescueCountry"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
