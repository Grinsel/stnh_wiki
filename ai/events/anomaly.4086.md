# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4086`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4086](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4086)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfromfrom`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Once the ship drifting by \[From.From.From.GetName\] was towed out of the debris, we were able to send in an away team to investigate. They uncovered a murder scene. Only one crew member has been found - a long-eared, amphibian biped who appears to have been stabbed repeatedly.

With its crew evidently dead, the ship is now up for grabs. It is fitted with very efficient thrusters, the structure and design of which are beyond us at present. The vessel is not armed, seemingly having been used as a transport for important personnel.

Repurposing it into an exploration vessel would be a minor undertaking. However, if we deconstruct it and study the engines in greater detail, we may instead be able to apply its ingenious design to our own fleets.

## Options (2)

1. Repurpose it into a science vessel.
2. Tear it down and study the engines.

## Option 1 of 2: Repurpose it into a science vessel.

Button text key: `anomaly.4086.a`

**Tooltip:** *Gain a Courier-class ship.* (key `anomaly.4086.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - **The owner:**
      - Remember this as target *"me"*
  - **Create a new fleet:**
    - Name: NAME Alien Ship
    - **Effect:**
      - Transfer ownership to: Target "me"
      - **Create Ship Design:**
        - Design: NAME Alien Ship
      - **Create a new ship:**
        - Name: NAME Gallant Dawn
        - Design: Last Created Design
        - Upgradable: **no**
      - Set Location: Fromfromfrom
      - Apply modifier **"Enhanced Survey Scanner"** for -1 days

## Option 2 of 2: Tear it down and study the engines.

Button text key: `anomaly.4086.b`

### Effects

- **The root scope -> The owner:**
  - Apply modifier **"Enhanced Ship Speed"** for -1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
