# Crystal Shattered

- **Type:** Event
- **ID:** `story.222`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.222](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.222)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Crystal Shattered (text key `story.222.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_fleet_evil` ([image](https://www.stnewhorizons.org/pictures/fleet_evil.webp))
- **Source file:** `story_events.txt`

## Description

We have destroyed the crystalline construct in the \[FromFrom.solar_system.GetName\] system. It proved hardier than expected, and some shards have been recovered for study. We should be able to emulate the reconstructive properties of the crystal matrix observed during the battle.

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- **The source:**
  - Country type is **Crystal**
- **The source (3rd level):**
  - Ship size is **Crystal Nidus**

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
