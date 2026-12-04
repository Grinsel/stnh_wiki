# The Ransomeers: Emergency Buoy

- **Type:** Event
- **ID:** `anomaly.3090`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3090](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3090)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Ransomeers: Emergency Buoy (text key `anomaly.3090.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

An emergency transmission buoy floats in gentle orbit around \[From.GetName\]. Its outer casing is heavily damaged, seemingly by glancing weapons fire or a powerful explosion.

It might be a \[Root.Owner.GetSpeciesAdj\] model for civilian ships - designed to be ejected as an emergency measure should the comms systems fail - but the extent of the damage makes it impossible to know for certain.

It is repeating a weak, distorted signal.

## Options (2)

1. Clean up the transmission.
2. It could be a trap - best leave it be.

## Option 1 of 2: Clean up the transmission.

Button text key: `anomaly.3090.a`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Emergency Buoy
    - Location: This
    - Owner: Root.Owner

## Option 2 of 2: It could be a trap - best leave it be.

Button text key: `anomaly.3090.b`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
