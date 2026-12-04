# Operation Failure

- **Type:** Event
- **ID:** `STH_operation.1408`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1408](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.1408)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Operation Failure (text key `STH_operation.1408.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genericEspionage` ([image](https://www.stnewhorizons.org/pictures/genericEspionage.webp))
- **Source file:** `STH_operation_events.txt`

## Description

Our attempts to sabotage and destroy our target was unsuccessful and the ship continues to function with minimal damage. Our operatives are working to ensure that this cannot be traced back to us.

## Options (1)

1. This is a failure.

## Option 1 of 1: This is a failure.

Button text key: `STH_operation.1408.a`

### Effects

- **If the following is true:**
  - Target "sabotaged ship owner" exists
- **Then do:**
  - Gain -10 intel on Target "sabotaged ship owner"
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"esp_target"* is set
  - Trigger event [STH_operation.1412](https://www.stnewhorizons.org/ai/events/STH_operation.1412.md)
  - Remove ship flag *"esp_target"*
  - Remove ship flag *"targeted_by\_"*
  - *@root = true*
  - **The owner:**
    - Remove country flag *"sabotaged_ship_owner"*
    - *@root = true*
  - *Log: "\[This.GetName\] Saved - STH_operation.1408"*

### Triggers events

- [Disaster averted](https://www.stnewhorizons.org/ai/events/STH_operation.1412.md) (`STH_operation.1412`)

## Triggered By (1)

Events that fire this event:

- [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`) - via option 1 "Destroy that ship.", option 2 "Destroy that ship.", option 3 "Destroy that ship.", option 4 "Destroy that ship."

## Triggers (1)

Events this event fires:

- [Disaster averted](https://www.stnewhorizons.org/ai/events/STH_operation.1412.md) (`STH_operation.1412`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Operation Report. Begin Operation](https://www.stnewhorizons.org/ai/events/STH_operation.1407.md) (`STH_operation.1407`)
- depth 1: [Operation Failure](https://www.stnewhorizons.org/ai/events/STH_operation.1408.md) (`STH_operation.1408`) <- **this event**
- depth 1: [Operation Success](https://www.stnewhorizons.org/ai/events/STH_operation.1409.md) (`STH_operation.1409`)
- depth 2: [Disaster averted](https://www.stnewhorizons.org/ai/events/STH_operation.1412.md) (`STH_operation.1412`)
- depth 2: [Ship Destroyed!](https://www.stnewhorizons.org/ai/events/STH_operation.1411.md) (`STH_operation.1411`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
