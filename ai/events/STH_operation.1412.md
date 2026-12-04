# Disaster averted

- **Type:** Event
- **ID:** `STH_operation.1412`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1412](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1412)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Disaster averted (text key `STH_operation.1412.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genericEspionage` ([image](https://www.stnewhorizons.org/pictures/genericEspionage.webp))
- **Source file:** `STH_operation_events.txt`

## Description

We have received a report from \[target_ship.GetName\] it appears the ship had a narrow escape, the chief engineer identifed a potential ship threatening issue, that left unchecked could have resulted in the destruction of the ship.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"target_ship"*

## Options (1)

1. A lucky escape.

## Option 1 of 1: A lucky escape.

Button text key: `STH_operation.1412.a`

## Triggered By (1)

Events that fire this event:

- [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`) - via option 1 "This is a failure."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`)
- depth 1: [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`)
- depth 1: [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`)
- depth 2: [Disaster averted](https://www.stnewhorizons.org/ai/events/STH_operation.1412.md) (`STH_operation.1412`) <- **this event**
- depth 2: [Ship Destroyed!](https://www.stnewhorizons.org/ai/events/STH_operation.1411.md) (`STH_operation.1411`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
