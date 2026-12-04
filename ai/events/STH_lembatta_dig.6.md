# STH_lembatta_dig.6.name

- **Type:** Event
- **ID:** `STH_lembatta_dig.6`
- **Listed in:** [Events > STH_lembatta_dig](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta-dig.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.6](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta_dig&selectedEvent=STH_lembatta_dig.6)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_lembatta_dig` (faction: generic, category: misc, 6 events)
- **Title:** STH_lembatta_dig.6.name (as shown in the wiki's event list; text key `STH_lembatta_dig.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_dig_site_events.txt`

## Description

The recorder's final cache identifies a small package of decontaminated Acheron data, left in a stable orbit for anyone willing to finish the crew's work. Recovering it closes a small but human chapter of the evacuation and adds a durable scientific record to the Accord.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Preserve their record and recover the safe archive.

## Option 1 of 1: Preserve their record and recover the safe archive.

Button text key: `STH_lembatta_dig.6.a`

### Effects

- **The owner:**
  - Set country flag *"lembatta_acheron_flight_recorder_complete"*
  - Medium Artifacts Reward: **yes**
- **The source -> The planet:**
  - Add deposit: **Acheron Flight Archive**

### Flags set

`lembatta_acheron_flight_recorder_complete`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Flags set by this event

`lembatta_acheron_flight_recorder_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
