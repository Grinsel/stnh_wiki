# Ancient Records

- **Type:** Event
- **ID:** `ancrel.8110`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8110](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8110)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Ancient Records (text key `ancrel.8110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ancient_records` ([image](https://www.stnewhorizons.org/pictures/ancient_records.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

Ancient, partially translated records have been discovered amongst the ruins being excavated on \[From.Planet.GetName\]. \[Root.GetLeaderName\] reports that the records contain several technical specifications that may be of value to our scientists.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The owner:**
  - **Locked Random List:**
    - **10:**
      - **Gain monthly resources (scaled):**
        - Resource: Engineering Research
        - `value = 24`
        - `min = 500`
        - `max = 1000000`
    - **10:**
      - **Gain monthly resources (scaled):**
        - Resource: Physics Research
        - `value = 24`
        - `min = 500`
        - `max = 1000000`
    - **10:**
      - **Gain monthly resources (scaled):**
        - Resource: Society Research
        - `value = 24`
        - `min = 500`
        - `max = 1000000`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
