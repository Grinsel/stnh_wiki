# STH_tng.17

- **Type:** Event
- **ID:** `STH_tng.17`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.17](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Create Tng Neutral Zone: **yes**
- **The newly created country:**
  - **If the following is true:**
    - Country type is **Neutral Zone**
  - **Then do:**
    - Set variable *"tngneutralZoneDurationYears"* = 100
  - Remember this as target *"tngNZTemp"*

## Triggered By (1)

Events that fire this event:

- [Federation Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_tng.16.md) (`STH_tng.16`) - via option 1 "Form the Neutral Zone."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Romulan Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_tng.15.md) (`STH_tng.15`)
- depth 5: [Federation Neutral Zone](https://www.stnewhorizons.org/ai/events/STH_tng.16.md) (`STH_tng.16`)
- depth 6: [`STH_tng.17`](https://www.stnewhorizons.org/ai/events/STH_tng.17.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
