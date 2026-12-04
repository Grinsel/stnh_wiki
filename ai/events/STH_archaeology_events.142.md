# Chroniton Radiation Exposure

- **Type:** Event
- **ID:** `STH_archaeology_events.142`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.142](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.142)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Chroniton Radiation Exposure (text key `STH_archaeology_events.142.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

Following a surge in chroniton radiation, a crew member working on the excavation on \[From.Planet.GetName\] has ingeniously managed to convert a part of the radiation to storable energy using the \[Root.GetName\]'s deflector array and several high-grade EPS capacitors.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_archaeology_events.142.a`

### Effects

- **The owner:**
  - Small Scaling Energy Reward: **yes**
- **The source:**
  - +2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
