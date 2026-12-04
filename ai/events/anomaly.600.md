# Asteroid Collision

- **Type:** Event
- **ID:** `anomaly.600`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.600](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.600)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Asteroid Collision (text key `anomaly.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

A large mineral-rich asteroid collided with \[From.GetName\] at some point during the previous thousand years in what must have been a major impact event. An abundance of minerals can now be found on the \[From.GetPlanetMoon\] in the vicinity of the impact crater.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. A fortuitous event.

## Option 1 of 1: A fortuitous event.

Button text key: `anomaly.600.a`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Asteroid Collision"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Mine

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
