# OK

- **Type:** Event
- **ID:** `fallen_empires.13`
- **Listed in:** [Events > fallen_empires](https://www.stnewhorizons.org/ai/events/groups/fallen-empires.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.13](https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fallen_empires` (faction: generic, category: misc, 12 events)
- **Title:** OK (text key `OK`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `fallen_empire_events.txt`

## Description

OK

## Trigger Conditions

The event can only fire if:

- Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - Create Fallen Empire Fleet: **yes**

## Triggered By (6)

Events that fire this event:

- [`fallen_empires_awakening.1`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md) - via its own effects (not a specific option)
- [`fallen_empires_awakening.3`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.3.md) - via its own effects (not a specific option)
- [`fallen_empires_awakening.2001`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2001.md) - via its own effects (not a specific option)
- [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`) - via option 1 "Battle Stations."
- [Harsh Words from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.123.md) (`STH_prodigy.123`) - via option 1 "We must prepare."
- [A message of Peace from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.125.md) (`STH_prodigy.125`) - via option 1 "Understood."

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [OK](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) (`fallen_empires.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
