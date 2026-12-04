# Precious Moon

- **Type:** Event
- **ID:** `anomaly.340`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.340](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.340)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Precious Moon (text key `anomaly.340.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description

A more detailed scan of one of the many natural satellites orbiting the gas giant \[From.GetName\] has revealed a deposit of precious metals and minerals that was overlooked in the initial survey. Although the moon is very small, it has a stable orbit around its primary and appears tectonically stable.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. An excellent find.

## Option 1 of 1: An excellent find.

Button text key: `anomaly.340.a`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Precious Moon"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Energy Source

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
