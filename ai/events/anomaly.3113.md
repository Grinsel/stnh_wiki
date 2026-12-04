# Of Transmissions Decoded

- **Type:** Event
- **ID:** `anomaly.3113`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3113](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Of Transmissions Decoded (text key `anomaly.3113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_alien_ruins` ([image](https://www.stnewhorizons.org/pictures/alien_ruins.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Science Officer \[From.GetLeaderName\] reports that the signal broadcast by the transmission beacon on \[From.From.GetName\] has been decoded.

It is a memorial message, decrying the loss of hundreds of lives in a battle millennia past. A stalwart alliance apparently fell victim to treachery and deceit, and a massive fleet wiped itself out before the enemy had even arrived, as ally turned on ally.

Apparently these desiccated hulks were left in place as floating grave-markers, the crews having been destroyed by surgical strikes to weak points in their ships' hulls.

## Options (2)

1. `anomaly.3113.a`
2. Calculate the wrecked fleet's trajectory and current position.

An option name shown in code is the localisation key of the button text; that key has no text in the game's localisation files.

## Option 1 of 2: `anomaly.3113.a`

### Effects

- **The source's source:**
  - Add deposit: **Ancient Wreckage**

## Option 2 of 2: Calculate the wrecked fleet's trajectory and current position.

Button text key: `anomaly.3113.b`

### Effects

- **Begin event chain:**
  - Event Chain: Wrecked Fleet Chain
  - **Target:** root
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Set country flag *"wrecked_fleet"*
    - **40:**
      - Set country flag *"wrecker_pirates"*
  - **Closest System:**
    - **Where:**
      - Has no owner
      - **The root scope:**
        - **Intel Level:**
          - Level: None
          - System: Prev
      - **Any System Planet:**
        - Is Asteroid: **yes**
      - **Not:** Star flag *"hostile_system"* is set
    - +20 Min Steps
    - Set star flag *"wrecked_fleet_system"*
    - **The root scope:**
      - **Create a point of interest:**
        - Id: Wrecked Fleet Poi
        - Name: Projected Location
        - Desc: We have calculated the drifting battlefield's current position to be somewhere in the indicated system. It would be prudent to investigate the site, given the opportunity.
        - Event Chain: Wrecked Fleet Chain
        - Location: Prev

### Flags set

`wrecked_fleet`, `wrecked_fleet_system`, `wrecker_pirates`

## Flags set by this event

`wrecked_fleet`, `wrecked_fleet_system`, `wrecker_pirates`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
