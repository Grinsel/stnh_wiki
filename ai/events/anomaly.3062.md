# Head in the Sand

- **Type:** Event
- **ID:** `anomaly.3062`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3062](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3062)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Head in the Sand (text key `anomaly.3060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The \[Root.GetFleetName\]'s high-tensile wires eventually managed to raise the submerged alien vessel, only to be met by the recognizable whirring of weapons systems powering up!

## Options (1)

1. Evasive maneuvers!

## Option 1 of 1: Evasive maneuvers!

Button text key: `anomaly.3062.a`

**Tooltip:** *The Ostrich attacks!* (key `anomaly.3062.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Create a new country:**
    - Name: NAME Unknown Ancientry
    - Type: Faction
  - **The newly created country:**
    - **Create a new fleet:**
      - Name: NAME Head-In-Sand
      - **Effect:**
        - Transfer ownership to: The previous scope
        - **Create a new ship:**
          - Graphical Culture: Pirate 01
          - Name: NAME Ostrich
          - Design: Yridian Destroyer
        - Set Location: From
    - **Set Faction Hostility:**
      - Become hostile towards yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
