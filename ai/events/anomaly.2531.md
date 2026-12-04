# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.2531`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2531](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2531)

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

The team under Science Officer \[Root.GetLeaderName\] has finished their expedition on \[From.From.GetName\] and returned to the \[Root.GetName\]. Thankfully, the starship graveyard on the surface proved to be a technological treasure trove.

Studying the remains of these vessels has advanced our research in certain fields by several years, and there are yet things to discover. A permanent science outpost in orbit would be a great boon to our starship engineering efforts.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- ***Behind the scenes:***
  - **FROMFROM:**
    - Apply modifier **"Starship Graveyard"** for -1 days
- **FROMFROM:**
  - Set Deposit: Ancient Wreckage
- **The leader:**
  - +200 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
