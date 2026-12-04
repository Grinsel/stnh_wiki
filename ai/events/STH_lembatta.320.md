# The Long Watch Begins

- **Type:** Event
- **ID:** `STH_lembatta.320`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.320](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.320)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Long Watch Begins (text key `STH_lembatta.320.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `this`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The crew of \[Root.GetName\] has completed its preparations at the Acheron Beacon. Under Accord protocol, the vessel will patrol the stabilised red lanes, catalogue unusual signals, and return to the capital when recalled or when its ten-year watch concludes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - Remember this as target *"lembatta_accord_patrol_system"*

## Options (1)

1. Begin the long watch.

## Option 1 of 1: Begin the long watch.

Button text key: `STH_lembatta.320.a`

### Effects

- Set Event Locked: **yes**
- Set fleet flag *"lembatta_accord_patrol_fleet"*
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"lembatta_accord_patrol_leader"*
- **The owner:**
  - Set country flag *"lembatta_accord_patrol_active"*
  - **Start Situation:**
    - Type: Patrol the Lembatta Accord
    - **Target:** event_target:lembatta_accord_patrol_system

### Flags set

`lembatta_accord_patrol_active`, `lembatta_accord_patrol_fleet`, `lembatta_accord_patrol_leader`

## Flags set by this event

`lembatta_accord_patrol_active`, `lembatta_accord_patrol_fleet`, `lembatta_accord_patrol_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
