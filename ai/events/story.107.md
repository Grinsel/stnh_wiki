# Amoebas Pacified

- **Type:** Event
- **ID:** `story.107`
- **Listed in:** [Events > story](https://www.stnewhorizons.org/ai/events/groups/story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.107](https://www.stnewhorizons.org/events.html?namespace=story&selectedEvent=story.107)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `story` (faction: generic, category: story, 28 events)
- **Title:** Amoebas Pacified (text key `story.107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_fleet_neutral` ([image](https://www.stnewhorizons.org/pictures/fleet_neutral.webp))
- **Source file:** `story_events.txt`

## Description

Temporarily refraining from venting certain emissions from our vessels' reactor cores while in the immediate vicinity of Space Amoebas flocks seems to be enough to not arouse their ire.

With this new protocol in place they no longer pose a threat, and we have been able to study them at close range.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country type is **Amoeba**
  - **Set Faction Hostility:**
    - Become hostile towards no
    - Set Friendly: **yes**
    - **Target:** root

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `story.107.a`

**Tooltip:** *Amoeboid Pacification modifier added, giving the following effects: Space Amoeba fleets are rendered non-hostile* (key `story.107.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Apply modifier **"Amoeboid Pacification"** for -1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
