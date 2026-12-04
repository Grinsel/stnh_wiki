# Tactical Terraforming Successful

- **Type:** Event
- **ID:** `anomaly.233`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.233](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.233)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Tactical Terraforming Successful (text key `anomaly.233.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_physics_research` ([image](https://www.stnewhorizons.org/pictures/physics_research.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

Science Officer \[Root.GetLeaderName\] is proud to report that \[From.From.GetName\] can now be re-classified as an Arid rather than Barren planet. This grand experiment has greatly enriched the \[Root.Owner.GetSpeciesAdj\] sciences.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Change Pc: Class M-H (Torrid)
  - Reset Planet: **yes**

## Options (1)

1. Marvelous.

## Option 1 of 1: Marvelous.

Button text key: `MARVELOUS`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
