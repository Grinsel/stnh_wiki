# STH_fix.123

- **Type:** Event
- **ID:** `STH_fix.123`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.123](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Unaffected Race**
  - Trigger event [fallen_empires_awakening.1](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md)

## Triggers (1)

Events this event fires:

- [`fallen_empires_awakening.1`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`fallen_empires_awakening.1`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md)
- depth 3: [`STH_fix.123`](https://www.stnewhorizons.org/ai/events/STH_fix.123.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
