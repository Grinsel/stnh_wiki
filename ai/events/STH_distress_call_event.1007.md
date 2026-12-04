# Subspace Anomaly

- **Type:** Event
- **ID:** `STH_distress_call_event.1007`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1007](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.1007)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Subspace Anomaly (text key `STH_distress_call_event.1007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

\[Root.Owner.GetCaptainTitle\] chose incorrectly, as the shuttle passed through the reflection of the \[Root.GetFleetName\]. As the subspace breach is rapidly closing, \[Root.Owner.GetCaptainTitle\] orders the \[Root.GetFleetName\] to race toward the breach in the subspace bubble and escape.

On the other side in real space, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] orders the same approach used to pierce the surface area of the subspace bubble, eventually causing the entire region to evaporate in a burst of neutrinos.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] is presumed dead.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - Set Event Locked: **no**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_distress_call_event.1007.a`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
- **The leader:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) (`STH_distress_call_event.1005`) - via option 1 "Port.", option 2 "Starboard."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1000.md) (`STH_distress_call_event.1000`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1001.md) (`STH_distress_call_event.1001`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1002.md) (`STH_distress_call_event.1002`)
- depth 3: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1003.md) (`STH_distress_call_event.1003`)
- depth 4: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1005.md) (`STH_distress_call_event.1005`)
- depth 5: [Subspace Anomaly](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.1007.md) (`STH_distress_call_event.1007`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
