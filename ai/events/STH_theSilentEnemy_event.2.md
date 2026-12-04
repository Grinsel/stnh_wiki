# The Silent Enemy

- **Type:** Event
- **ID:** `STH_theSilentEnemy_event.2`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** The Silent Enemy (text key `STH_theSilentEnemy_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starfleet_early_ship` ([image](https://www.stnewhorizons.org/pictures/starfleet_early.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

Within minutes of the aliens entering warp, the \[Root.GetFleetName\]'s sensor lock on their vessel starts to deteriorate. Five minutes more and the ship has disappeared from sensors completely. Captain \[Root.GetLeaderName\] orders additional power to the sensors and another subspace disturbance is detected several light-hours away.

Arriving at the coordinates the vessel is nowhere to be seen, however the subspace disturbance has at its heart an exotic particle fountain, rapidly decaying in intensity. Accepting that the alien vessel cannot be located, Captain \[Root.GetLeaderName\] commits the \[Root.GetFleetName\] to the study of the particle fountain before it collapses.

## Options (1)

1. At least this wasn't a complete waste.

## Option 1 of 1: At least this wasn't a complete waste.

Button text key: `STH_theSilentEnemy_event.2.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## Triggered By (1)

Events that fire this event:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`) - via option 1 "Attempt to follow the ship."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.2.md) (`STH_theSilentEnemy_event.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
