# Objects In Space

- **Type:** Event
- **ID:** `STH_minor_anomaly.4`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.4](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Objects In Space (text key `STH_minor_anomaly.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_alienProbe` ([image](https://www.stnewhorizons.org/pictures/alienProbe.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

After several hours of searching, the Science Officer of the \[Root.GetName\] reports that they have located something on sensors, and proposes a modulated anti-proton stream may be able to reveal more information.

Captain \[Root.Leader.GetName\] approves and the antiproton beam is fired at the coordinates from the main deflector array.

Moments later something appears on sensors. It appears to be a probe, though it is armed and powering weapons.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new country:**
  - Name: Ancient Civilisation
  - Type: Faction
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - **Create a new fleet:**
    - Name: NAME Ancient Combat Drone
    - **Effect:**
      - Transfer ownership to: PREV
      - **Create a new ship:**
        - Name: NAME Ancient Combat Drone
        - Design: NAME Ancient Combat Drone
      - Set Location: From
  - **Set Faction Hostility:**
    - Become hostile towards yes

## Options (1)

1. Red alert!

## Option 1 of 1: Red alert!

Button text key: `STH_minor_anomaly.4.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
