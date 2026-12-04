# Resource Cache

- **Type:** Event
- **ID:** `ancrel.8040`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8040](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8040)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Resource Cache (text key `ancrel.8040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_resource_cache` ([image](https://www.stnewhorizons.org/pictures/resource_cache.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

\[Root.GetLeaderName\] discovered an ancient cache of resources among the ruins on \[From.Planet.GetName\]. They are even now in the process of being shipped off to our central stores.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **Locked Random List:**
  - **10:**
    - **The owner:**
      - Gain Minerals +1500
  - **10:**
    - **The owner:**
      - Gain Energy Credits +1500
  - **10:**
    - **The owner:**
      - Small Plus Fixed Alloys Reward: **yes**
  - **10:**
    - **The owner:**
      - Large Fixed Exotic Gases Reward: **yes**
  - **10:**
    - **The owner:**
      - Large Fixed Rare Crystals Reward: **yes**
  - **10:**
    - **The owner:**
      - Large Fixed Volatile Motes Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
