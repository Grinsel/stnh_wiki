# Future Starship Investigation

- **Type:** Event
- **ID:** `STH_archaeology_events.145`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.145](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.145)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Future Starship Investigation (text key `STH_archaeology_events.145.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_darkShipInterior` ([image](https://www.stnewhorizons.org/pictures/darkShipInterior.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

While investigating the vessel from the future, the expedition has discovered a number of fully charged energy storage devices in the ship's cargo bay.

While the exact workings of the energy stores are a mystery, they do use an interface compatible with current standards.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_archaeology_events.145.a`

### Effects

- **The owner:**
  - Small Scaling Energy Reward: **yes**
  - Small Artifacts Reward: **yes**
- **The source:**
  - +1 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
