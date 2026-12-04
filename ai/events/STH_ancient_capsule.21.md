# Ancient Capsule

- **Type:** Event
- **ID:** `STH_ancient_capsule.21`
- **Listed in:** [Events > STH_ancient_capsule](https://www.stnewhorizons.org/ai/events/groups/sth-ancient-capsule.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ancient_capsule&selectedEvent=STH_ancient_capsule.21](https://www.stnewhorizons.org/events.html?namespace=STH_ancient_capsule&selectedEvent=STH_ancient_capsule.21)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_ancient_capsule` (faction: generic, category: anomaly, 9 events)
- **Title:** Ancient Capsule (text key `STH_ancient_capsule.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_ancientCapsule1` ([image](https://www.stnewhorizons.org/pictures/ancientCapsule1.webp))
- **Source file:** `STH_anomaly_ancientCapsule.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A message beacon is placed beside the capsule, notifying any passing ships of the nature of the vessel as gravesite.

**Condition** (this text is used if):

- **The owner:**
  - Is not a Machine Empire

## Description variant 2 of 2

A message beacon is placed beside the capsule, notifying any passing ships of the nature of the vessel as \[Root.Owner.GetName\] storage facility.

**Condition** (this text is used if):

- **The owner:**
  - Is a Machine Empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **no**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

## Triggered By (1)

Events that fire this event:

- [Investigate the Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.2.md) (`STH_ancient_capsule.2`) - via option 2 "Let them rest in peace.", option 4 "Leave them be."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.1.md) (`STH_ancient_capsule.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.1.md) (`STH_ancient_capsule.1`)
- depth 1: [Investigate the Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.2.md) (`STH_ancient_capsule.2`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.10.md) (`STH_ancient_capsule.10`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.11.md) (`STH_ancient_capsule.11`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.12.md) (`STH_ancient_capsule.12`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.13.md) (`STH_ancient_capsule.13`)
- depth 2: [Ancient Capsule](https://www.stnewhorizons.org/ai/events/STH_ancient_capsule.21.md) (`STH_ancient_capsule.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
