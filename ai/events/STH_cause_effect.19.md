# The final destruction

- **Type:** Event
- **ID:** `STH_cause_effect.19`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.19](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.19)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** The final destruction (text key `STH_cause_effect.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

An officer reports that something is emerging from the distortion and an unidentified starship emerges. The ship is on a collision course with the \[cause_effect_leader.GetName\], just a few seconds from impact and the helm still fails to respond. There is no response when the \[cause_effect_leader.GetName\] hails the other ship. The Captain asks for suggestions. Someone suggests putting the engines into full reverse in a bid to avoid the collision, while the Science Officer alternatively suggests using the tractor beam to alter the ship's trajectory.

## Options (1)

1. The ship is destroyed a final time.

## Option 1 of 1: The ship is destroyed a final time.

Button text key: `STH_cause_effect.19.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_cause_effect.20](https://www.stnewhorizons.org/ai/events/STH_cause_effect.20.md)

### Triggers events

- [STH_cause_effect.20.name](https://www.stnewhorizons.org/ai/events/STH_cause_effect.20.md) (`STH_cause_effect.20`)

## Triggered By (1)

Events that fire this event:

- [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.18.md) (`STH_cause_effect.18`) - via option 1 "Not again."

## Triggers (1)

Events this event fires:

- [STH_cause_effect.20.name](https://www.stnewhorizons.org/ai/events/STH_cause_effect.20.md) (`STH_cause_effect.20`) - from option 1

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
- depth 9: [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.18.md) (`STH_cause_effect.18`)
- depth 10: [The final destruction](https://www.stnewhorizons.org/ai/events/STH_cause_effect.19.md) (`STH_cause_effect.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
