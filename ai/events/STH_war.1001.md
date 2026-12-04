# STH_war.1001

- **Type:** Event
- **ID:** `STH_war.1001`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.1001](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"sth_war_system_ongoing"* is set
- **Then do:**
  - *Log: "STH_war.1001 - war system ongoing"*
  - Trigger event [STH_war.0](https://www.stnewhorizons.org/ai/events/STH_war.0.md) after 5 days
- **Otherwise:**
  - Trigger event [STH_war.99](https://www.stnewhorizons.org/ai/events/STH_war.99.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md) - from the event's own effects (not a specific option)
- [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.99.md) (`STH_war.99`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [`STH_war.1001`](https://www.stnewhorizons.org/ai/events/STH_war.1001.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
