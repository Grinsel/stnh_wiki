# The Tree

- **Type:** Event
- **ID:** `anomaly.4130`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4130](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4130)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Tree (text key `anomaly.4130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:MonsterLocation`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Among the asteroids around \[From.GetName\] a tree is drifting through the emptiness of space. An unprecedented and highly unlikely event! The tree is surrounded in a protective bubble, reminiscent of an energy shield.

Suddenly we detect some hostile space dwellers on approach! This coincided with some sap leaking through the trees shield while we collected samples. Could it have agitated the creatures?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Carrier Flag: Current Planet
- **The star system:**
  - **Random System Planet:**
    - **Where:**
      - **Not:** Has Carrier Flag: Current Planet
    - Remember this as target *"MonsterLocation"*
    - Create Amoeba Country: **yes**
    - **Target "amoeba country":**
      - **Create a new fleet:**
        - Name: NAME Life Tree Protectors
        - **Effect:**
          - Transfer ownership to: The previous scope
          - **Create a new ship:**
            - Name: NAME Life Tree Protector
            - Design: NAME Large Space Organism Orange
          - **Create a new ship:**
            - Name: NAME Life Tree Protector
            - Design: NAME Large Space Organism Orange
          - **Create a new ship:**
            - Name: NAME Life Tree Protector
            - Design: NAME Large Space Organism Orange
          - Set Location: Event Target:MonsterLocation
          - Set Fleet Stance: Aggressive
          - Set Aggro Range Measure From: Self
          - +1000 Set Aggro Range
          - **Queue Actions:**
            - **Wait:**
              - +10 Duration
              - +3

## Options (1)

1. We need to figure out what is going on!

## Option 1 of 1: We need to figure out what is going on!

Button text key: `anomaly.4130.a`

### Effects

- **Enable special project:**
  - Name: The Tree
  - Owner: Root
  - Location: From

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
