# The Silent Enemy

- **Type:** Event
- **ID:** `STH_theSilentEnemy_event.12`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.12](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** The Silent Enemy (text key `STH_theSilentEnemy_event.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starshipAttacked` ([image](https://www.stnewhorizons.org/pictures/starshipAttacked.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

The \[Root.GetFleetName\] surges forward on an intercept course with the vessel. The tactical officer is ordered to disable the enemy's weapons array, and several well placed shots later the vessel shows visible damage.

A spread of torpedoes of unknown form are launched from the enemy ship and strike the \[Root.GetFleetName\]'s hull. The ship rocks violently. The harmonics of the structural integrity field appear to have rendered the enemy projectiles more potent. A lucky shot penetrates through to the \[Root.GetFleetName\]'s warp core, and in a flash of bright blue light the ship is destroyed, killing all hands.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Kill leader:**
  - Class: Scientist
  - Show Notification: **no**
- **The fleet:**
  - Destroy Fleet: This

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_theSilentEnemy_event.12.a`

### Effects

- **The owner:**
  - Gain Influence -75

## Triggered By (3)

Events that fire this event:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`) - via option 2 "Full power to the weapons. Engage!"
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.4.md) (`STH_theSilentEnemy_event.4`) - via option 2 "Full power to the weapons. Engage!"
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.7.md) (`STH_theSilentEnemy_event.7`) - via option 2 "Full power to the weapons. Engage!"

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.12.md) (`STH_theSilentEnemy_event.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
