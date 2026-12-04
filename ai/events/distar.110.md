# White Hell

- **Type:** Event
- **ID:** `distar.110`
- **Listed in:** [Events > distar](https://www.stnewhorizons.org/ai/events/groups/distar.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=distar&selectedEvent=distar.110](https://www.stnewhorizons.org/events.html?namespace=distar&selectedEvent=distar.110)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `distar` (faction: generic, category: misc, 1 events)
- **Title:** White Hell (text key `distar.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_frozen` ([image](https://www.stnewhorizons.org/pictures/frozen_planet.webp))
- **Source file:** `distant_stars_events.txt`

## Description

Despite the seemingly frozen surface of \[From.GetName\], the planet's orbital path around \[From.GetStarName\] leaves it blistering at several hundred degrees. Under normal circumstances this would sublimate the ice on \[From.GetName\]'s surface. However, extreme gravitational pressure exerted by the planet's ultra-dense core keeps the water in a solid state, resulting in a planet of fiery hot ice.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - Has Deposit For: Mining Station
  - **Then do:**
    - Clear Deposits: **yes**

## Options (1)

1. Curious.

## Option 1 of 1: Curious.

Button text key: `CURIOUS`

### Effects

- **The source:**
  - Add deposit: **Anomalous Readings**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
