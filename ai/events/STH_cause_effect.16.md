# Free from the loop

- **Type:** Event
- **ID:** `STH_cause_effect.16`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.16](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.16)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Free from the loop (text key `STH_cause_effect.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

The bay door opens with gas violently rushing out, but the result is only partially successful in pushing the ship out of the path of the other ship, the second vessel clips the larger vessel and explodes. However the \[cause_effect_ship.GetName\] is spared too much damage. Power is restored and \[cause_effect_leader.GetName\] asks what happened, the wreckage of the other vessels suggests that had also been stuck in the same time loop for over one hundred years.

## Options (1)

1. Search the wreckage for the resources.

## Option 1 of 1: Search the wreckage for the resources.

Button text key: `STH_cause_effect.16.a`

### Effects

- **The owner:**
  - Gain Minerals +100, Energy Credits +1000, Dilithium +10

## Triggered By (2)

Events that fire this event:

- [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`) - via option 1 "Blow the shuttle bay doors.", option 2 "Blow the shuttle bay doors."
- [STH_cause_effect.20.name](https://www.stnewhorizons.org/ai/events/STH_cause_effect.20.md) (`STH_cause_effect.20`) - via option 1 "Full Reverse."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`)
- depth 6: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`)
- depth 7: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)
- depth 8: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.12.md) (`STH_cause_effect.12`)
- depth 9: [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`)
- depth 10: [Free from the loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.16.md) (`STH_cause_effect.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
