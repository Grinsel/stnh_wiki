# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.2521`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2521](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2521)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

After continued studies of the massive skeletal remains found on \[From.From.GetName\], Science Officer \[Root.GetLeaderName\] has concluded that the creature served as some kind of organic starship. Much smaller bones from at least three separate species were found within the larger skeleton, and we assume these came from members of the crew.

For unknown reasons, this organic starship suffered catastrophic damage and crash-landed on \[From.From.GetName\]. While we cannot begin to understand the biological engineering necessary to "grow" a starship like this, the study of these bones alone has substantially advanced our knowledge.

## Options (1)

1. Incredible.

## Option 1 of 1: Incredible.

Button text key: `INCREDIBLE`

### Effects

- ***Behind the scenes:***
  - **FROMFROM:**
    - Apply modifier **"Organic Starship"** for -1 days
- **FROMFROM:**
  - Add deposit: **Ancient Ruins**
  - Add deposit: **Ancient Wreckage**
- **The leader:**
  - +200 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
