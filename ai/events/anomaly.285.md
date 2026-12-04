# Unusual Tectonics

- **Type:** Event
- **ID:** `anomaly.285`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.285](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.285)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Unusual Tectonics (text key `anomaly.285.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

What the \[Root.GetName\] found on \[From.GetName\] were not buildings, but surprisingly regular mineral outcroppings. Science Officer \[Root.GetLeaderName\] asserts that these angular blocks of rock are the product of interactions between tectonic plates, their shapes the result of the unusual tectonophysics inherent in the planet's crust.

The perfect angularity of these thrust faults implies a possibility of aliens tampering with \[From.GetName\]'s crust at some point in the past.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. Most intriguing.

## Option 1 of 1: Most intriguing.

Button text key: `anomaly.285.a`

**Tooltip:** *Adds the Unusual Tectonics modifier to \[From.GetName\]: +2 +2* (key `anomaly.285.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Unusual Tectonics"** for -1 days
    - Add deposit: **Ancient Wreckage**
    - Add deposit: **Anomalous Readings**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
