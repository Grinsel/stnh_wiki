# Khitomer: Sufficient help provided

- **Type:** Event
- **ID:** `STH_klingon_story.2020`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2020](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer: Sufficient help provided (text key `STH_klingon_story.2020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our efforts have made a small headway in repairing the damage to Khitomer, which should speed up the time it takes for the planet to fully recover from the damage done during the sneak attack. The Klingons are mildly thankful for our efforts and it looks like this will go some way to building a better relationship between our worlds.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - -20 Add Planet Devastation

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_klingon_story.2020.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Add Casus Belli:**
    - Type: Cb Honour Revenge
    - Who: Event Target:Romulan Star Empire
    - `days = 360`
  - Apply opinion modifier *"opinion_small_boost"* towards Target "rescueCountry"
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_concerned"* towards Target "rescueCountry"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
