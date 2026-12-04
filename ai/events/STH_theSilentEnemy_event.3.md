# The Silent Enemy

- **Type:** Event
- **ID:** `STH_theSilentEnemy_event.3`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** The Silent Enemy (text key `STH_theSilentEnemy_event.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSilentEnemy1` ([image](https://www.stnewhorizons.org/pictures/theSilentEnemy1.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

Within minutes of the aliens entering warp, the \[Root.GetFleetName\]'s sensor lock on their vessel starts to deteriorate. Five minutes more and the ship has disappeared from sensors completely. Captain \[Root.GetLeaderName\] orders additional power to the sensors and another subspace disturbance is detected several light-hours away.

Arriving at the coordinates the vessel appeared to be attempting to widen the disturbance through an tachyon emission of an unknown nature, however as the \[Root.GetFleetName\] draws nearer the emissions are cut.

The vessel raises its shields and powers up what appears to be its weapon systems.

## Options (2)

1. Hail them.
2. Full power to the weapons. Engage!

## Option 1 of 2: Hail them.

Button text key: `STH_theSilentEnemy_event.3.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Trigger event [STH_theSilentEnemy_event.8](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.8.md) after 2 days
    - **30:**
      - Trigger event [STH_theSilentEnemy_event.9](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.9.md) after 2 days
    - **50:**
      - Trigger event [STH_theSilentEnemy_event.10](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.10.md) after 2 days

### Triggers events

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.8.md) (`STH_theSilentEnemy_event.8`)
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.9.md) (`STH_theSilentEnemy_event.9`)
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.10.md) (`STH_theSilentEnemy_event.10`)

## Option 2 of 2: Full power to the weapons. Engage!

Button text key: `STH_theSilentEnemy_event.3.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_theSilentEnemy_event.11](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.11.md) after 2 days
    - **50:**
      - Trigger event [STH_theSilentEnemy_event.12](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.12.md) after 2 days

### Triggers events

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.11.md) (`STH_theSilentEnemy_event.11`)
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.12.md) (`STH_theSilentEnemy_event.12`)

## Triggered By (1)

Events that fire this event:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`) - via option 1 "Attempt to follow the ship."

## Triggers (5)

Events this event fires:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.8.md) (`STH_theSilentEnemy_event.8`) - from option 1
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.9.md) (`STH_theSilentEnemy_event.9`) - from option 1
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.10.md) (`STH_theSilentEnemy_event.10`) - from option 1
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.11.md) (`STH_theSilentEnemy_event.11`) - from option 2
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.12.md) (`STH_theSilentEnemy_event.12`) - from option 2

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
