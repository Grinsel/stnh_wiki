# Buried Starship

- **Type:** Event
- **ID:** `STH_archaeology_events.120`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.120](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.120)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Buried Starship (text key `STH_archaeology_events.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darkShipInterior` ([image](https://www.stnewhorizons.org/pictures/darkShipInterior.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

The subspace inverter has successfully dispersed the chroniton bubble around the buried \[Root.Owner.GetName\] vessel.

As a security team from the \[Root.GetName\] sweeps into the ship, the mystery only deepens. The vessel is from the future.

While all computer systems have been completely disabled, a single datapad on the bridge shows a log entry from nearly sixty years in the future.

Further analysis of the ship indicates that while almost all of its systems have been destroyed, there is still a wealth of recoverable technology to be unearthed. \[Root.Owner.GetCaptainTitle\] \[Root.Leader.GetName\] orders immediate excavation of the vessel, for analysis on \[Root.Owner.Capital.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Excavate the vessel.

## Option 1 of 1: Excavate the vessel.

Button text key: `STH_archaeology_events.120.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
