# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.2551`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2551](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2551)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

The \[Root.GetFleetName\] has successfully restored power to the automated shipyard over \[From.From.From.GetName\]. The facility immediately resumed its interrupted construction order, using what materials it had on hand to build three advanced raiders of an unknown design.

Unfortunately, the ancient facility broke down completely afterwards and has been deemed beyond repair. We have sent crews to the new ships and commissioned them into our fleet.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The owner:**
  - Remember this as target *"owner_country"*
  - **Create a new fleet:**
    - Name: NAME New Ships
    - **Settings:**
      - Spawn Debris: **no**
    - **Effect:**
      - Transfer ownership to: PREV
      - **Create Ship Design:**
        - Design: Miradorn Raider
      - **Create a new ship:**
        - Name: NAME Specter
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
        - Upgradable: **no**
      - **Create a new ship:**
        - Name: Ghost
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
        - Upgradable: **no**
      - **Create a new ship:**
        - Name: Wraith
        - Design: Last Created Design
        - Graphical Culture: Pirate 01
        - Upgradable: **no**
      - Set Location: FROMFROM

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
