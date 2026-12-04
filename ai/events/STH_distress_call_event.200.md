# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.200`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.200](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.200)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:distressLocation`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Arriving at the source of the distress call near \[From.GetName\], the \[Root.GetFleetName\] has come across a freighter in the \[Root.Owner.Capital.GetName\] Cargo Service.

Answering the hail, the \[Root.Owner.GetCaptainTitle\] of the freighter apologises for the inconvenience and clarifies that the distress call was accidentally triggered by a crewman performing a diagnostic on the ship's communications array.

While \[Root.Owner.GetName\] protocol is clear that such events should be followed up with an open channel 'all clear' broadcast, it is up to the discretion of individual \[Root.Owner.GetCaptainTitle\]s to decide how to administer such protocol breaches.

## Options (2)

1. It was an honest mistake.
2. Impose a fine for violation of protocol.

## Option 1 of 2: It was an honest mistake.

Button text key: `STH_distress_call_event.200.a`

### Effects

- **The owner:**
  - Massive Fixed Influence Reward: **yes**
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 6`
    - `min = 100`
    - `max = 500`

## Option 2 of 2: Impose a fine for violation of protocol.

Button text key: `STH_distress_call_event.200.b`

### Effects

- **The owner:**
  - Medium Plus Fixed Energy Reward: **yes**
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Energy Credits
    - `value = 6`
    - `min = 100`
    - `max = 1000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
