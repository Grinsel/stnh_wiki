# Illicit Communications

- **Type:** Event
- **ID:** `anomaly.3065`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3065](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3065)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Illicit Communications (text key `anomaly.3065.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

A cobbled-together comms repeater has been inexpertly strapped to \[From.GetName\].

Science Officer \[Root.GetLeaderName\] is confident that this is part of a relay network for pirate communications. Initial analysis indicates that the messages relayed are not of a particularly strategically sensitive nature, but rather private inter-ship communications between individual crewmembers.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (2)

1. Perhaps we can learn something about life in deep space.
2. Perhaps we can learn something useful about life in deep space.

## Option 1 of 2: Perhaps we can learn something about life in deep space.

Button text key: `anomaly.3065.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

### Effects

- **The leader:**
  - Gain trait: **Expertise: Statecraft**
- ***Behind the scenes:***
  - **The source:**
    - Add deposit: **Ancient Ruins**
    - Add deposit: **Ancient Ruins**

## Option 2 of 2: Perhaps we can learn something useful about life in deep space.

Button text key: `anomaly.3065.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has authority type **Machine Intelligence**

### Effects

- **The leader:**
  - Gain trait: **Expertise: Biology**
- ***Behind the scenes:***
  - **The source:**
    - Add deposit: **Ancient Ruins**
    - Add deposit: **Ancient Ruins**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
