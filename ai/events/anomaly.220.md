# Mineralistic

- **Type:** Event
- **ID:** `anomaly.220`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.220](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.220)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Mineralistic (text key `anomaly.220.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_big_landing_ship` ([image](https://www.stnewhorizons.org/pictures/big_landing_ship.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

Science Officer \[Root.GetLeaderName\] has provided us with a detailed report on \[From.GetName\]'s geological riches. Apparently the planet's unique tectonic history has served to concentrate many minerals of interest to the \[Root.GetName\] near the surface.

## Options (1)

1. Fantastic.

## Option 1 of 1: Fantastic.

Button text key: `FANTASTIC`

**Tooltip:** *Adds the Raw Materials modifier to \[From.GetName\]: Additional Minerals* (key `anomaly.220.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Raw Materials"** for -1 days
    - Add deposit: **Rich Mountain**
    - Add deposit: **Submerged Ore Veins**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
