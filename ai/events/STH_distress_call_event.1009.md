# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.1009`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1009](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1009)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.1009.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

The nadion pulse rebounds from the quantum singularity and appears to reflect from the boundaries of the subspace bubble, each time gaining in amplitude.

Nearly fifty rebounds occur before the \[Root.GetFleetName\] is hit by the pulse which blasts a hole through an unused cargo bay killing several.

While repairs begin, the establishing of a dampening field around the exterior sensors to hail the other vessel appears to be the only option immediately available.

## Options (1)

1. Establish the dampening field.

## Option 1 of 1: Establish the dampening field.

Button text key: `STH_distress_call_event.1009.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_distress_call_event.1003](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) after 7 days
  - **If the following is true:**
    - Has Hp Percentage: at least 0.75
  - **Then do:**
    - +50 Reduce Hp Percent
  - **Otherwise, if:**
    - Has Hp Percentage: at least 0.5
  - **Then do:**
    - +25 Reduce Hp Percent

### Triggers events

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`)

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`) - via option 2 "Fire nadion pulse at the singularity."

## Triggers (1)

Events this event fires:

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`)
- depth 3: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1009.md) (`STH_distress_call_event.1009`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
