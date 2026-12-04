# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.1002`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1002](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1002)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] orders a full reverse, before plotting a course to the nearest starbase to repair.

Several hours pass before the \[Root.GetFleetName\]'s sensors detect another type-4 quantum singularity identical to the near around \[From.GetName\].

It's fast apparent that it is the same anomaly. The \[Root.GetFleetName\] is trapped inside a subspace bubble formed by the singularity.

The Chief Engineer suggests establishing a dampening field around the exterior sensors in order to help clear up the distress call from the other ship. The Tactical Officer counters that a targeted nadion pulse aimed at the singularity's core might disrupt the subspace bubble enough to release both vessels into normal space.

## Options (2)

1. Establish the dampening field.
2. Fire nadion pulse at the singularity.

## Option 1 of 2: Establish the dampening field.

Button text key: `STH_distress_call_event.1002.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_distress_call_event.1003](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) after 7 days

### Triggers events

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`)

## Option 2 of 2: Fire nadion pulse at the singularity.

Button text key: `STH_distress_call_event.1002.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **15:**
      - Trigger event [STH_distress_call_event.1008](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1008.md) after 2 days
    - **20:**
      - Trigger event [STH_distress_call_event.1009](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1009.md) after 2 days

### Triggers events

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1008.md) (`STH_distress_call_event.1008`)
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1009.md) (`STH_distress_call_event.1009`)

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`) - via option 1 "Full reverse."

## Triggers (3)

Events this event fires:

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`) - from option 1
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1008.md) (`STH_distress_call_event.1008`) - from option 2
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1009.md) (`STH_distress_call_event.1009`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
