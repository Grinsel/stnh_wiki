# Contact Reestablished

- **Type:** Event
- **ID:** `STH_operations_fail.110`
- **Listed in:** [Events > STH_operations_fail](https://www.stnewhorizons.org/ai/events/groups/sth-operations-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.110](https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operations_fail` (faction: generic, category: misc, 7 events)
- **Title:** Contact Reestablished (text key `STH_operations_fail.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_changeling1` ([image](https://www.stnewhorizons.org/pictures/changeling1.webp))
- **Source file:** `STH_operation_fail_events.txt`

## Description

Our special forces teams have managed to recover the Founder and our espionage team from underneath the eyes of our enermy forces. Allowing to resume our operations in this sector.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Spynetwork:**
  - +10 Add Spy Network Level
- **The source:**
  - Set Espionage Operation Progress Locked: **no**

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_operations_fail.110.a`

## Triggered By (1)

Events that fire this event:

- [Contact lost with infiltration team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.100.md) (`STH_operations_fail.100`) - via option 1 "We must recover the Founder."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Contact lost with infiltration team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.100.md) (`STH_operations_fail.100`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact lost with infiltration team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.100.md) (`STH_operations_fail.100`)
- depth 1: [Contact Reestablished](https://www.stnewhorizons.org/ai/events/STH_operations_fail.110.md) (`STH_operations_fail.110`) <- **this event**
- depth 1: [Failed to recover our team](https://www.stnewhorizons.org/ai/events/STH_operations_fail.111.md) (`STH_operations_fail.111`)
- depth 1: [Changeling infiltrator uncovered](https://www.stnewhorizons.org/ai/events/STH_operations_fail.112.md) (`STH_operations_fail.112`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
