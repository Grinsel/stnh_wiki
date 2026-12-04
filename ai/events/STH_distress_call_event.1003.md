# Subspace Anomaly

- **Type:** Event
- **ID:** `STH_distress_call_event.1003`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1003](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1003)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Subspace Anomaly (text key `STH_distress_call_event.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

The dampening field is established around the external sensors and slowly the interference blocking the other vessel's transmission is compensated for.

The crew are astonished to hear the voice of \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] reciting \[Root.Leader.GetHerHis\] initial hail to the trapped ship, which imaging improvements now show to be an exact duplicate of the \[Root.GetFleetName\].

The Science Officer believes that the other ship is a temporally distorted mirror image, and that the \[Root.GetFleetName\] itself is trapped inside the subspace bubble.

The crew theorise that a stream of warp particles fired from the main deflector may be able to punch a hole through the subspace bubble. Alternatively a tetryon pulse might dissipate the bubble entirely.

## Options (2)

1. Reroute warp particles to the deflector.
2. Fire a tetryon pulse.

## Option 1 of 2: Reroute warp particles to the deflector.

Button text key: `STH_distress_call_event.1003.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_distress_call_event.1004](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1004.md) after 2 days
    - **30:**
      - Trigger event [STH_distress_call_event.1005](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) after 2 days

### Triggers events

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1004.md) (`STH_distress_call_event.1004`)
- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) (`STH_distress_call_event.1005`)

## Option 2 of 2: Fire a tetryon pulse.

Button text key: `STH_distress_call_event.1003.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_distress_call_event.1004](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1004.md) after 2 days
    - **70:**
      - Trigger event [STH_distress_call_event.1005](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) after 2 days

### Triggers events

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1004.md) (`STH_distress_call_event.1004`)
- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) (`STH_distress_call_event.1005`)

## Triggered By (3)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`) - via option 1 "Establish the dampening field."
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1009.md) (`STH_distress_call_event.1009`) - via option 1 "Establish the dampening field."
- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1011.md) (`STH_distress_call_event.1011`) - via option 1 "Establish the dampening field."

## Triggers (2)

Events this event fires:

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1004.md) (`STH_distress_call_event.1004`) - from option 1, option 2
- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) (`STH_distress_call_event.1005`) - from option 1, option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`)
- depth 3: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
