# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.1000`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1000](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Arriving at the source of the distress call near \[From.GetName\], the \[Root.GetFleetName\] is able to determine that the ship in distress appears to be trapped near the event horizon of a type-4 quantum singularity.

While contact can not be established between the vessels due to the subspace interference, the Chief Engineer suggests using a subspace tractor beam to pull the vessel out of the grip of the singularity. The option is not without risk however, and the Tactical Officer advises against the move.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"parallaxAnomaly"*

## Options (2)

1. Prepare the subspace tractor beam.
2. Reverse course. It's too dangerous.

## Option 1 of 2: Prepare the subspace tractor beam.

Button text key: `STH_distress_call_event.1000.a`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **yes**
  - Trigger event [STH_distress_call_event.1001](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) after 2 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`)

## Option 2 of 2: Reverse course. It's too dangerous.

Button text key: `STH_distress_call_event.1000.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_distress_call_event.1012](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1012.md) after 2 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1012.md) (`STH_distress_call_event.1012`)

## Triggers (2)

Events this event fires:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`) - from option 1
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1012.md) (`STH_distress_call_event.1012`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`) <- **this event**
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1012.md) (`STH_distress_call_event.1012`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1010.md) (`STH_distress_call_event.1010`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1011.md) (`STH_distress_call_event.1011`)
- depth 3: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`)
- depth 3: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1008.md) (`STH_distress_call_event.1008`)
- depth 3: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1009.md) (`STH_distress_call_event.1009`)
- depth 4: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1004.md) (`STH_distress_call_event.1004`)
- depth 4: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) (`STH_distress_call_event.1005`)
- depth 5: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1006.md) (`STH_distress_call_event.1006`)
- depth 5: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1007.md) (`STH_distress_call_event.1007`)

## Flags set by this event

`parallaxAnomaly`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
