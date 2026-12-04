# Subspace Anomaly

- **Type:** Event
- **ID:** `STH_distress_call_event.1005`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1005](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1005)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Subspace Anomaly (text key `STH_distress_call_event.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

The warp particles have created a hole in the subspace bubble, but it measures on a few tens of metres across. \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] believes a dekyon beam fired from a shuttlecraft close to the breach may be able to widen the hole further.

Approaching the breach, the shuttle fires the dekyon beam and the gap widens to several hundred metres, easily enough to fit the \[Root.GetFleetName\] through.

The shuttle's sensors are disabled by the subspace distortion however, and the \[Root.Owner.GetCaptainTitle\] is forced to determine which of the two \[Root.GetFleetName\] images on the screen is real and which is a temporal reflection. The vessel to port which faces the breach, or the vessel to starboard which faces away from it.

## Options (2)

1. Port.
2. Starboard.

## Option 1 of 2: Port.

Button text key: `STH_distress_call_event.1005.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_distress_call_event.1006](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1006.md) after 2 days
    - **70:**
      - Trigger event [STH_distress_call_event.1007](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1007.md) after 2 days

### Triggers events

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1006.md) (`STH_distress_call_event.1006`)
- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1007.md) (`STH_distress_call_event.1007`)

## Option 2 of 2: Starboard.

Button text key: `STH_distress_call_event.1005.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_distress_call_event.1006](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1006.md) after 2 days
    - **30:**
      - Trigger event [STH_distress_call_event.1007](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1007.md) after 2 days

### Triggers events

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1006.md) (`STH_distress_call_event.1006`)
- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1007.md) (`STH_distress_call_event.1007`)

## Triggered By (1)

Events that fire this event:

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`) - via option 1 "Reroute warp particles to the deflector.", option 2 "Fire a tetryon pulse."

## Triggers (2)

Events this event fires:

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1006.md) (`STH_distress_call_event.1006`) - from option 1, option 2
- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1007.md) (`STH_distress_call_event.1007`) - from option 1, option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`)
- depth 3: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`)
- depth 4: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) (`STH_distress_call_event.1005`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
