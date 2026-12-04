# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4011`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4011](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4011)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The crew of the ship has been found dead. What is more disturbing is that they appear to have been killed by some highly advanced brain parasites, which infested them and drove them mad. Thanks to Science Officer \[Root.GetLeaderName\]'s findings we were able to protect our own crew from being infected!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"derelict_ship_location"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
- ***Behind the scenes:***
  - **The source's source:**
    - Destroy Ambient Object: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
