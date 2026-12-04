# Return to Xindus

- **Type:** Event
- **ID:** `STH_xindi_story.31`
- **Listed in:** [Events > STH_xindi_story](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.31](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_story&selectedEvent=STH_xindi_story.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_story` (faction: xindi, category: story, 15 events)
- **Title:** Return to Xindus (text key `STH_xindi_story.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindusRemains` ([image](https://www.stnewhorizons.org/pictures/xindusRemains.webp))
- **Source file:** `STH_xindi_story_events.txt`

## Description

The \[From.GetFleetName\] has located the intact but damaged frame of a civilian ship dating from the civil war in an eccentric orbit.

Basic propulsion and navigation systems were installed prior to the cataclysm and with a modest amount of refitting, the vessel could once again enter service.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_xindi_story.31.a`

### Effects

- ***Behind the scenes:***
  - **Create a new fleet:**
    - Name: Ancient Xindi Civilian Vessel
    - **Effect:**
      - Transfer ownership to: The root scope
      - Set Location: Root.From
      - **Create a new ship:**
        - Name:
        - Design: Ancient Xindi Civilian Vessel
        - Prefix: **yes**
        - **Effect:**
          - +8 Reduce Hp Percent

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
