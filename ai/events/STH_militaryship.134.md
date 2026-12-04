# Station saved

- **Type:** Event
- **ID:** `STH_militaryship.134`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.134](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.134)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Station saved (text key `STH_militaryship.134.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Reports from our fleet have come in, thankfully through the skilled efforts of the captain and crew the research station and the valuable research was saved. The lead scientist was able to recover additional valuable resources from the experiment which we can add to our stockpile.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "research target 1":**
  - Destroy Ship: THIS

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Randomly choose one of:**
  - **33:**
    - Gain Trained Officers +200, Engineering Research +50
  - **33:**
    - Gain Trained Officers +200, Physics Research +50
  - **33:**
    - Gain Trained Officers +200, Society Research +50
- Gain Trained Officers +200, Engineering Research +50
- **Randomly choose one of:**
  - **25:**
    - Medium Fixed Time Crystal Reward: **yes**
  - **25:**
    - Medium Fixed Latinum Reward: **yes**
  - **25:**
    - Large Fixed Trellium Reward: **yes**
  - **25:**
    - Large Fixed Dark Matter Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
