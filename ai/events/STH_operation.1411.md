# Ship Destroyed!

- **Type:** Event
- **ID:** `STH_operation.1411`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1411](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1411)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Ship Destroyed! (text key `STH_operation.1411.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_operation_events.txt`

## Description

Our military services have reported the sad loss of the \[target_ship.GetName\] with the unfortunate loss of all hands. It appears that a major system failure occured and cascaded through the ship, our internal services are investigating but it appears there is very little evidence remaining.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"target_ship"*

## Options (1)

1. This is awful.

## Option 1 of 1: This is awful.

Button text key: `STH_operation.1411.a`

### Effects

- Destroy Ship: THIS

## Triggered By (1)

Events that fire this event:

- [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`) - via option 1 "Operation Complete."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`)
- depth 1: [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`)
- depth 1: [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`)
- depth 2: [Disaster averted](https://www.stnewhorizons.org/ai/events/STH_operation.1412.md) (`STH_operation.1412`)
- depth 2: [Ship Destroyed!](https://www.stnewhorizons.org/ai/events/STH_operation.1411.md) (`STH_operation.1411`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
