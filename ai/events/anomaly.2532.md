# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.2532`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2532](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2532)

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

The team under Science Officer \[Root.GetLeaderName\] has finished their expedition on \[From.From.GetName\] and returned to the \[Root.GetName\]. Sadly, the wrecked starships on the surface were too badly damaged to recover any useful technologies.

These vessels were clearly very advanced, however, and we could gain valuable engineering insights if we analyze the way they were designed. We should consider the construction of a permanent science outpost in orbit.

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- ***Behind the scenes:***
  - **FROMFROM:**
    - Apply modifier **"Starship Graveyard"** for -1 days
- **FROMFROM:**
  - Set Deposit: Ancient Wreckage
- **The leader:**
  - +200 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
