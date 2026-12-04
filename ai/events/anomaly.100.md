# Catching up with a Pioneer

- **Type:** Event
- **ID:** `anomaly.100`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.100](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.100)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Catching up with a Pioneer (text key `anomaly.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

An aluminum plate, anodized gold, is recovered from the surface of \[From.GetName\]. Everyone aboard the \[Root.GetName\] recognize it long before analysis and database cross-referencing confirm its origins.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"found_pioneer"*

## Options (1)

1. The plaque from Pioneer... 11.

## Option 1 of 1: The plaque from Pioneer... 11.

Button text key: `anomaly.100.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Flags set by this event

`found_pioneer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
