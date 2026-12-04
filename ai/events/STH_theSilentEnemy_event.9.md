# The Silent Enemy

- **Type:** Event
- **ID:** `STH_theSilentEnemy_event.9`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.9](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** The Silent Enemy (text key `STH_theSilentEnemy_event.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSilentEnemy1` ([image](https://www.stnewhorizons.org/pictures/theSilentEnemy1.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

The \[Root.GetFleetName\]'s communication officer repeats an all frequencies hail to the alien vessel. The bridge crew awaits response in tense silence, with only the hum of the ship's Engines in the background.

An alert chimes. The alien ship has powered its Engines and has once again entered warp.

Accepting the aliens do not wish to be contacted, Captain \[Root.GetLeaderName\] orders a course plotted to the next system. The physics department looks forward to reviewing the subspace data gathered during this encounter.

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `STH_theSilentEnemy_event.9.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## Triggered By (3)

Events that fire this event:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`) - via option 1 "Hail them."
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.4.md) (`STH_theSilentEnemy_event.4`) - via option 1 "Hail them."
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.7.md) (`STH_theSilentEnemy_event.7`) - via option 1 "Hail them."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.9.md) (`STH_theSilentEnemy_event.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
