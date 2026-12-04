# Head in the Sand

- **Type:** Event
- **ID:** `anomaly.3061`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3061](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3061)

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

The \[Root.GetFleetName\] eventually succeeds in raising the submerged alien vessel.

It is empty. Almost stripped bare, in fact.

Its crew must have abandoned ship before it was left to burrow into the particulate surface of \[From.From.GetName\], and they took most of the ship's non-critical internals with them. The engineers of the \[Root.GetFleetName\] have managed to essentially hotwire the vessel, and have replenished its dwindling energy stores.

## Options (1)

1. A fresh commission for the \[Root.Owner.GetSpeciesAdj\] fleet.

## Option 1 of 1: A fresh commission for the \[Root.Owner.GetSpeciesAdj\] fleet.

Button text key: `anomaly.3061.a`

**Tooltip:** *Gain a Corvette-class ship.* (key `anomaly.3061.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Remember this as target *"owner_country"*
    - **Create a new fleet:**
      - Name: NAME Head-In-Sand
      - **Effect:**
        - Transfer ownership to: The previous scope
        - **Create Ship Design:**
          - Design: Promellian Battlecruiser
        - **Create a new ship:**
          - Graphical Culture: Generic 01
          - Name: NAME Ostrich
          - Design: Last Created Design
          - Upgradable: **no**
        - Set Location: From

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
