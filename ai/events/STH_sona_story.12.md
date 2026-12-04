# Holoship

- **Type:** Event
- **ID:** `STH_sona_story.12`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.12](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.12)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Holoship (text key `STH_sona_story.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_holoship` ([image](https://www.stnewhorizons.org/pictures/baku_holoship.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Whilst investigating one of the lakes to the south of the Ba'ku village, \[Leader.GetName\] picked up a strange neutrino emission coming from the centre of the lake. On closer inspection, a cloaked holoship was found containing an exact replica of the Ba'ku village.

It looks like there is a plan to actively remove the Ba'ku from their home. As \[Leader.GetName\] turns to return to their base a disrupter beam blasts the wall behind them.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. \[Leader.GetName\] is under attack.

## Option 1 of 1: \[Leader.GetName\] is under attack.

Button text key: `STH_sona_story.12.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - Set country flag *"baku_site_3"*
- **The source:**
  - +3 Add Stage Clues

### Flags set

`baku_site_3`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Flags set by this event

`baku_site_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
