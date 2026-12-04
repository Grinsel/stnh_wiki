# Treasure Chamber

- **Type:** Event
- **ID:** `ancrel.8060`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8060](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8060)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Treasure Chamber (text key `ancrel.8060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_treasure_pile` ([image](https://www.stnewhorizons.org/pictures/treasure_pile.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

A small hidden treasure chamber was recently uncovered by \[Root.GetLeaderName\] at the archaeological dig site on \[From.Planet.GetName\]. Although most of the found trinkets are of little practical use, they have a substantial energy credit value.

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
      - Large Fixed Energy Reward: **yes**
  - **10:**
    - **The owner:**
      - Large Fixed Energy Reward: **yes**
  - **10:**
    - **The owner:**
      - Large Fixed Energy Reward: **yes**
  - **10:**
    - **The owner:**
      - Gain Energy Credits +1400
  - **10:**
    - **The owner:**
      - Large Plus Fixed Energy Reward: **yes**
  - **10:**
    - **The owner:**
      - Large Plus Fixed Energy Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
