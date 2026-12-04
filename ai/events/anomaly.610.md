# Microsingularity

- **Type:** Event
- **ID:** `anomaly.610`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.610](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.610)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Microsingularity (text key `anomaly.610.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

A microsingularity recently intersected \[From.GetName\], passing straight through the core and emerging on the other side of the \[From.GetPlanetMoon\]. The encounter does not seem to have caused any permanent damage, but it has altered the energy output of the planetary core slightly in a way that defies our current scientific models. Further study may be warranted.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Microsingularity"** for -1 days
- **FROM:**
  - Set Deposit: Anomalous Readings

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
