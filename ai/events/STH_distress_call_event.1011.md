# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.1011`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1011](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1011)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Switching to secondary relays, the subspace tractor continues to pull the other vessel closer. Sensor readings are limited, but the ship appears to be surrounded by a shimmer of chroniton particles.

As the two ships come closer still the secondary relays overheat and explode disabling the tractor beam. A series of smaller explosions occur along the EPS grid through to the cargo bay, killing several.

While repairs begin, the Chief Engineer suggests establishing a dampening field around the exterior sensors in order to help clear up the distress call from the other ship.

## Options (1)

1. Establish the dampening field.

## Option 1 of 1: Establish the dampening field.

Button text key: `STH_distress_call_event.1011.a`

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

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`) - via option 2 "Switch to backup relays and maintain the tractor."

## Triggers (1)

Events this event fires:

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1011.md) (`STH_distress_call_event.1011`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
