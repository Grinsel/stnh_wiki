# Swirling Shadows

- **Type:** Event
- **ID:** `anomaly.225`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.225](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.225)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Swirling Shadows (text key `anomaly.225.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

Immense, ragged planes of shadow drift across \[From.GetName\]'s face.

They are cast not by clouds but by sheets of organic material drifting through the upper layers of the atmosphere, hinged - or rather jointed - to allow for a small degree of articulation.

Science Officer \[Root.GetLeaderName\] is as yet unwilling to say whether these things are flora or fauna, or what possible purpose, if any, their elaborate shadow-casting might serve.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

**Tooltip:** *Adds the Shadow Play modifier to \[From.GetName\]: +4* (key `anomaly.225.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Shadow Play"** for -1 days
  - **The source:**
    - Add deposit: **Ancient Ruins**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
