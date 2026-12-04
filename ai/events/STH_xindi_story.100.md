# Return to Xindus

- **Type:** Event
- **ID:** `STH_xindi_story.100`
- **Listed in:** [Events > STH_xindi_story](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.100](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_story` (faction: xindi, category: story, 15 events)
- **Title:** Return to Xindus (text key `STH_xindi_story.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindusRemains` ([image](https://www.stnewhorizons.org/pictures/xindusRemains.webp))
- **Source file:** `STH_xindi_story_events.txt`

## Description

\[Root.GetCaptainTitle\] \[From.Leader.GetName\] aboard the \[From.GetFleetName\] has recovered what appears to be a cache of frozen Xindi-Avian eggs from the remains of a military hospital embedded in a seven kilometre wide ball of rubble.

The walls of the hospital seem to have been reinforced with a primitive structural integrity field, preventing the destruction of the interior.

While no Xindi-Avians escaped the destruction of Xindus, the possibility of restoring the species is too important to ignore.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"xindi_avian_eggs_found"*

## Options (1)

1. Thaw the eggs.

## Option 1 of 1: Thaw the eggs.

Button text key: `STH_xindi_story.100.a`

### Effects

- ***Behind the scenes:***
  - **Enable special project:**
    - Name: Xindi-Avian Restoration
    - Owner: Root
    - Location: Root.Capital Scope

## Flags set by this event

`xindi_avian_eggs_found`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
