# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.50`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.50](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:swordOfKahless5Target`
- **Picture:** `sth_GFX_evt_theSwordOfKahless7` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless7.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The approximate location of the Hur'q storage facility on the colony has been identified.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: SwordOfKahless5Target
  - Remember this as target *"swordOfKahless5Target"*

## Options (1)

1. We must do all we can to preserve the integrity of the Empire!

## Option 1 of 1: We must do all we can to preserve the integrity of the Empire!

Button text key: `STH_klingon_story.50.a`

### Effects

- **Target "swordOfKahless5Target":**
  - Create Archaeological Site: Sword of Kahless

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
