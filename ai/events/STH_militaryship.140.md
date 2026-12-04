# Station saved

- **Type:** Event
- **ID:** `STH_militaryship.140`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.140](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.140)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Station saved (text key `STH_militaryship.140.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have good news from the research station, our expert engineer was not only able to save the station and crew, but a few days working with the scientists they were able to boost the research output of the station by a small fraction and do it under the time estimate. Is there anything these miracle workers can't do?

## Description variant 2 of 2

Our Tal Shiar operative has reported back from their mission, after successfully ensuring that the station was saved and the research was kept secure. The Tal'Shiar operative was also able to sufficiently 'motivate' the researchers to produce additional output on a monthly basis.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Randomly choose one of:**
  - **33:**
    - Gain Trained Officers +200, Engineering Research +30
  - **33:**
    - Gain Trained Officers +200, Physics Research +30
  - **33:**
    - Gain Trained Officers +200, Society Research +30
- **Randomly choose one of:**
  - **25:**
    - Medium Fixed Time Crystal Reward: **yes**
  - **25:**
    - Medium Fixed Latinum Reward: **yes**
  - **25:**
    - Large Fixed Trellium Reward: **yes**
  - **25:**
    - Large Fixed Dark Matter Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Engineering Research
  - `value = 5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
