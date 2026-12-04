# Shore Leave

- **Type:** Event
- **ID:** `STH_galactic_features.3052`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3052](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3052)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Shore Leave (text key `STH_galactic_features.3052.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_risan_rain` ([image](https://www.stnewhorizons.org/pictures/risan_rain.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Not every holiday is a good one, sometimes the weather ruins it, sometimes a band of thugs desguise themselves as beautiful dancers and tie you up and leave you overnight without your uniform. Whatever the reason this was not a good shore leave for the crew of \[holiday_fleet.GetName\] and a few days they would rather forget.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"holiday_leader"*
- Remember this as target *"holiday_fleet"*
- **The owner:**
  - **Abort Special Project:**
    - Type: Shore Leave for a Scientist
  - **Abort Special Project:**
    - Type: Shore Leave for an Admiral
  - **Abort Special Project:**
    - Type: Shore Leave for a General

## Options (1)

1. That is a shame.

## Option 1 of 1: That is a shame.

Button text key: `STH_galactic_features.3052.a`

### Effects

- Set Event Locked: **no**
- **The leader:**
  - **Randomly choose one of:**
    - **25:**
      - -150 Add Experience
    - **25:**
      - -50 Add Experience
    - **25:**
      - **Add Timed Trait:**
        - Trait: Stressed
        - `days = 360`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
