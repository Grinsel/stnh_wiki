# Ancient Manufactory: Nest Disturbed

- **Type:** Event
- **ID:** `anomaly.3129`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3129](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3129)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Ancient Manufactory: Nest Disturbed (text key `anomaly.3129.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

As the old rock tumblers spin up, something spills out.

Far from the polished mineral ore expected, jagged crystal edges shred the decrepit orbital station before turning their attention to the \[Root.GetFleetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"manufactory4"*
- **Pick a random country:**
  - **Where:**
    - Country type is **Crystal**
  - Remember this as target *"crystal_country"*
  - **Create a new fleet:**
    - Name: NAME Nesting Crystals
    - **Effect:**
      - Transfer ownership to: Target "crystal country"
      - **Create a new ship:**
        - Name: NAME Tau
        - Design: Small Crystal Entity Blue
      - **Create a new ship:**
        - Name: NAME Epsilon
        - Design: Small Crystal Entity Blue
      - **Create a new ship:**
        - Name: NAME Omega
        - Design: Small Crystal Entity Blue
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

`manufactory4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
