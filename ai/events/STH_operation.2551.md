# New Contact

- **Type:** Event
- **ID:** `STH_operation.2551`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2551](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2551)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** New Contact (text key `communications_spread.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_star_chart` ([image](https://www.stnewhorizons.org/pictures/star_chart.webp))
- **Source file:** `STH_operation_events.txt`

## Description

We have received a communiqué from a previously unknown spacefaring empire that call themselves the \[From.GetName\]. They claim to have learned of our existence by listening in on the communications of another empire we are in contact with.

## Options (1)

1. Interesting...

## Option 1 of 1: Interesting...

Button text key: `communications_spread.2.a`

**Tooltip:** *Establishes communications with the \[From.GetName\].* (key `communications_spread.2.tooltip`)

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Remember this as target *"contact_empire"*
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [New Contact](https://www.stnewhorizons.org/ai/events/STH_operation.2551.md) (`STH_operation.2551`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
