# Consumed by Chaos

- **Type:** Event
- **ID:** `STH_minor_anomaly.506`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.506](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.506)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Consumed by Chaos (text key `STH_minor_anomaly.506.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

Scientist \[Root.GetLeaderName\]'s efforts were insufficient, and in the chaos of the mad crew, the main engines were overloaded. All hands were lost.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source (3rd level):**
  - Remember this as target *"derelict_ship_location"*
- **Kill leader:**
  - Class: Scientist
  - Show Notification: **no**
- **The fleet:**
  - Destroy Fleet: This

## Options (1)

1. Terrible news...

## Option 1 of 1: Terrible news...

Button text key: `TERRIBLE`

### Effects

- ***Behind the scenes:***
  - **The source (3rd level):**
    - Destroy Ambient Object: This

## Triggered By (1)

Events that fire this event:

- [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`) - via option 1 "Investigate a cure."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.501.md) (`STH_minor_anomaly.501`)
- depth 1: [Chaos Clothed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.503.md) (`STH_minor_anomaly.503`)
- depth 1: [Severed Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.504.md) (`STH_minor_anomaly.504`)
- depth 1: [Scarred by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.505.md) (`STH_minor_anomaly.505`)
- depth 1: [Consumed by Chaos](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.506.md) (`STH_minor_anomaly.506`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
