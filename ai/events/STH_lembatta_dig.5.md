# STH_lembatta_dig.5.name

- **Type:** Event
- **ID:** `STH_lembatta_dig.5`
- **Listed in:** [Events > STH_lembatta_dig](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta-dig.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.5](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.5)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_lembatta_dig` (faction: generic, category: misc, 6 events)
- **Title:** STH_lembatta_dig.5.name (as shown in the wiki's event list; text key `STH_lembatta_dig.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_dig_site_events.txt`

## Description

The surviving log records a difficult decision: the shuttle crew carried field data that could have endangered every refuge in the cluster. Their last transmission sent the data toward the Accord's future archival sites before they disappeared from the charts.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Reconstruct the crew's final log.

## Option 1 of 1: Reconstruct the crew's final log.

Button text key: `STH_lembatta_dig.5.a`

### Effects

- **The owner:**
  - Small Artifacts Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
