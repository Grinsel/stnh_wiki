# STH_lembatta_dig.4.name

- **Type:** Event
- **ID:** `STH_lembatta_dig.4`
- **Listed in:** [Events > STH_lembatta_dig](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta-dig.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.4](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.4)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_lembatta_dig` (faction: generic, category: misc, 6 events)
- **Title:** STH_lembatta_dig.4.name (as shown in the wiki's event list; text key `STH_lembatta_dig.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_dig_site_events.txt`

## Description

The recovered flight recorder belongs to an Acheron support shuttle that vanished during the original evacuation. Its final telemetry shows the crew deliberately steering away from an inhabited world after their systems began to fail.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Open the recorder's sealed memory core.

## Option 1 of 1: Open the recorder's sealed memory core.

Button text key: `STH_lembatta_dig.4.a`

### Effects

- **The owner:**
  - Small Scaling Unity Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
