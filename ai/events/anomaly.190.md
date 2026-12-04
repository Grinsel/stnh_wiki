# Moon Projection

- **Type:** Event
- **ID:** `anomaly.190`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.190](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.190)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Moon Projection (text key `anomaly.190.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

Science Officer \[Root.GetLeaderName\] reports that they do not trust the sensor readings they've gathered aboard the \[Root.GetName\], not one bit of it. They are especially suspicious of \[From.From.GetName\]'s moon, and have outlined a Special Project for further investigation.

Consult the Situation Log for details.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **Random Moon:**
      - Set Carrier Flag: Projecting Moon
      - **Enable special project:**
        - Name: Projecting
        - Location: This
        - Owner: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
