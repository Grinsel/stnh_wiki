# Leader injured

- **Type:** Event
- **ID:** `STH_archaeology_events.21`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.21](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.21)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Leader injured (text key `STH_archaeology_events.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_orb_of_emissary_1` ([image](https://www.stnewhorizons.org/pictures/orb_of_emissary_1.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

Suddenly \[Leader.GetName\] stumbled as the ground beneath them gives way. The medic rushes to their aid and notes that the Captain has taken a notible injury, yet they seem unaware of the pain and damage they have caused themselves.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. This is getting dangerous.

## Option 1 of 1: This is getting dangerous.

Button text key: `STH_archaeology_events.21.a`

### Effects

- **The leader:**
  - **Add Timed Trait:**
    - Trait: Injured
    - `months = 6`
  - **Randomly choose one of:**
    - **33:**
    - **33:**
      - Gain trait: **Maimed**
    - **33:**
      - **Add Timed Trait:**
        - Trait: Stressed
        - `months = 12`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
