# Ancient Manufactory: New Mining Station

- **Type:** Event
- **ID:** `anomaly.3126`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3126](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3126)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Ancient Manufactory: New Mining Station (text key `anomaly.3126.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The engineering corps completed their mission, retrofitting the decrepit mining station with adapted \[Root.Owner.GetSpeciesAdj\] parts and control mechanisms.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- ***Behind the scenes:***
  - **The star system:**
    - **Random System Ambient Object:**
      - **Where:**
        - Has Ambient Object Flag: Manufactory
      - Destroy Ambient Object: This
- **The source's source:**
  - Clear Deposits: **yes**
  - Add deposit: **Ancient Mine**
  - **Create Mining Station:**
    - Owner: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
