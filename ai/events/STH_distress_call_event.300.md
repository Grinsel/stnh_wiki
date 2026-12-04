# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.300`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.300](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.300)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:distressLocation`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Arriving at the source of the distress call near \[From.GetName\], the \[Root.GetFleetName\] has come across a freighter in the \[Root.Owner.Capital.GetName\] Cargo Service.

Answering the hail, the \[Root.Owner.GetCaptainTitle\] of the freighter appears disheveled and injured.

'Thank you for answering our distress call, \[Root.Owner.GetCaptainTitle\]. We're carrying ore from \[freighterOrigin.GetName\] and it looks to have been contaminated with unrefined kemocite. It destroyed our secondary cargo bay and damaged our engines.'

An engineering team dispatched to the vessel is quickly able to repair the freighter's engines.

Before leaving the freighter \[Root.Owner.GetCaptainTitle\] offers the contents of the damaged cargo bay as thanks for being rescued. While civilian refineries would find it difficult to process the remaining ore, the \[Root.Owner.GetName\] itself has a number of facilities that could handle it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is a colony
    - Remember this as target *"freighterOrigin"*

## Options (2)

1. The \[Root.Owner.Capital.GetName\] Cargo Service is grateful.
2. No reward is necessary.

## Option 1 of 2: The \[Root.Owner.Capital.GetName\] Cargo Service is grateful.

Button text key: `STH_distress_call_event.300.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Minerals
    - `value = 6`
    - `min = 100`
    - `max = 1000`
- **The owner:**
  - Medium Plus Fixed Alloys Reward: **yes**

## Option 2 of 2: No reward is necessary.

Button text key: `STH_distress_call_event.300.b`

### Effects

- **The owner:**
  - Massive Fixed Influence Reward: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
