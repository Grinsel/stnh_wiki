# Ancient Manufactory: Drones Activated

- **Type:** Event
- **ID:** `anomaly.3128`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3128](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3128)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Ancient Manufactory: Drones Activated (text key `anomaly.3128.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The \[Root.Owner.GetSpeciesName\] engineers' prodding and probing has proven fruitless. The station is too dilapidated to bring online, large sections of the structure simply collapsing under the strain of attempted reactivation.

As the manufactory's structural integrity finally failed, something, some things, emerged from its depths - cutting their way out with high-powered lasers and setting their sights on the \[Root.GetFleetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"manufactory3"*
- **Pick a random country:**
  - **Where:**
    - Country type is **Drone**
  - Remember this as target *"drone_country2"*
  - **Create a new fleet:**
    - Name: NAME Tricksy Mining Drones
    - **Effect:**
      - Transfer ownership to: Target "drone country2"
      - **Create a new ship:**
        - Name: NAME Drone 1433-D
        - Design: NAME Ancient Mining Drone
      - **Create a new ship:**
        - Name: NAME Drone 6732-A
        - Design: NAME Ancient Combat Drone
      - **Create a new ship:**
        - Name: NAME Drone 5110-X
        - Design: NAME Ancient Combat Drone
      - Set Location: Fromfrom
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - +1000 Set Aggro Range
      - **Queue Actions:**
        - **Repeat:**
          - **Wait:**
            - +999 Duration
- **The star system:**
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Manufactory
    - Destroy Ambient Object: This

## Options (1)

1. Battlestations!

## Option 1 of 1: Battlestations!

Button text key: `BATTLESTATIONS`

**Tooltip:** *The Ancient Manufactory is destroyed. The \[Root.GetFleetName\] is under attack!* (key `anomaly.3129.a.tooltip`)

## Flags set by this event

`manufactory3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
