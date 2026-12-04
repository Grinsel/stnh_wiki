# Science Team Fail to Escape

- **Type:** Event
- **ID:** `STH_dominion_story.242`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.242](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.242)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Science Team Fail to Escape (text key `STH_dominion_story.242.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The Vorta in charge of the prisoners from the Alpha Quadrant has reported that they have attempted to escape, and during their attempt, they were shot and killed by the shrouded Jem'Hadar who were guarding our facility.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominionTrapCountry"* is set
  - Remember this as target *"dominionTrapCountry"*

## Options (1)

1. Move on before the Jem'Hadar Show up.

## Option 1 of 1: Move on before the Jem'Hadar Show up.

Button text key: `STH_dominion_story.241.a`

### Effects

- Apply opinion modifier *"opinion_outraged"* towards Target "dominionTrapCountry"
- **Target "dominionTrapCountry":**
  - Apply opinion modifier *"opinion_outraged"* towards Target "the dominion"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
