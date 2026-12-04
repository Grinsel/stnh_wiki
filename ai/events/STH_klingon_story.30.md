# The Sword of Kahless

- **Type:** Event
- **ID:** `STH_klingon_story.30`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.30](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** The Sword of Kahless (text key `STH_klingon_story.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:swordOfKahless3Target`
- **Picture:** `sth_GFX_evt_theSwordOfKahless5` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless5.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The approximate location of the underwater Hur'q facility on \[swordOfKahless3Target.GetName\] has been identified.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: SwordOfKahless3Target
  - Remember this as target *"swordOfKahless3Target"*

## Options (1)

1. Investigate the site.

## Option 1 of 1: Investigate the site.

Button text key: `STH_klingon_story.30.a`

### Effects

- **Target "swordOfKahless3Target":**
  - Create Archaeological Site: Sword of Kahless

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
