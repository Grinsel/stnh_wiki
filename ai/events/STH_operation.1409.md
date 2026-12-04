# Operation Success

- **Type:** Event
- **ID:** `STH_operation.1409`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1409](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1409)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Operation Success (text key `STH_operation.1409.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_operation_events.txt`

## Description

Our agents have confirmed the destruction of our target, which was destroyed with the loss of all hands. Our enemy is none the wiser that we were responsible for the vessels loss, a fine victory for our espionage agency.

## Options (1)

1. Operation Complete.

## Option 1 of 1: Operation Complete.

Button text key: `STH_operation.1409.a`

### Effects

- **If the following is true:**
  - Target "sabotaged ship owner" exists
- **Then do:**
  - Gain -10 intel on Target "sabotaged ship owner"
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"targeted_by\_"* is set
    - *@root = true*
  - Trigger event [STH_operation.1411](https://www.stnewhorizons.org/ai/events/STH_operation.1411.md)
  - **The owner:**
    - Remove country flag *"sabotaged_ship_owner"*
    - *@root = true*
  - *Log: "\[This.GetName\] Destroyed - STH_operation.1409"*

### Triggers events

- [Ship Destroyed!](https://www.stnewhorizons.org/ai/events/STH_operation.1411.md) (`STH_operation.1411`)

## Triggered By (1)

Events that fire this event:

- [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`) - via option 1 "Destroy that ship.", option 2 "Destroy that ship.", option 3 "Destroy that ship.", option 4 "Destroy that ship."

## Triggers (1)

Events this event fires:

- [Ship Destroyed!](https://www.stnewhorizons.org/ai/events/STH_operation.1411.md) (`STH_operation.1411`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`)
- depth 1: [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`)
- depth 1: [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`) <- **this event**
- depth 2: [Disaster averted](https://www.stnewhorizons.org/ai/events/STH_operation.1412.md) (`STH_operation.1412`)
- depth 2: [Ship Destroyed!](https://www.stnewhorizons.org/ai/events/STH_operation.1411.md) (`STH_operation.1411`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
