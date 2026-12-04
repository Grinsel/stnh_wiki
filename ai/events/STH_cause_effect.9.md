# Caught in a time loop

- **Type:** Event
- **ID:** `STH_cause_effect.9`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.9](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Caught in a time loop (text key `STH_cause_effect.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

The following morning, the senior staff are briefing each other on the vast undertaking of charting the anomaly in the observation lounge. As they are about to return to duty, the Doctor reports the voices that she heard the previous night. The other staff are curious about her report and they are interrupted when a call from the bridge reports from the bridge indicate unusual sensor readings in the vicinity of the Ship. \[cause_effect_leader.GetName\] orders the helmsman to back the ship away slowly but can't as the maneuvering thrusters fail to respond. The distortion begins to fluctuate and power levels drop, this feels very familiar.

## Options (1)

1. Proceed...

## Option 1 of 1: Proceed...

Button text key: `STH_cause_effect.9.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.10](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md)

### Triggers events

- [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`)

## Triggered By (1)

Events that fire this event:

- [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`) - via option 1 "The ship is once again destroyed."

## Triggers (1)

Events this event fires:

- [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`) - from option 1

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
