# Nebula Investigation

- **Type:** Event
- **ID:** `STH_investigations.7`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.7](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Nebula Investigation (text key `STH_investigations.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

Following weeks of investigations \[investigating_ship_leader.GetName\] and the \[investigating_ship.GetName\] have completed their cataloguing and investigation into their assigned nebula.

Sadly their investigations revealed nothing of particular note about this Nebula, despite the initial promise.

## Options (1)

1. Back to Patrol.

## Option 1 of 1: Back to Patrol.

Button text key: `STH_investigations.7.a`

### Effects

- **The leader:**
  - +70 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.3`](https://www.stnewhorizons.org/ai/events/STH_investigations.3.md)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.4.md) (`STH_investigations.4`)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.5.md) (`STH_investigations.5`)
- depth 1: [Ambush in the Nebula](https://www.stnewhorizons.org/ai/events/STH_investigations.6.md) (`STH_investigations.6`)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.7.md) (`STH_investigations.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
