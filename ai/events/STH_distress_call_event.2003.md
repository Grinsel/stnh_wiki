# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.2003`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2003](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2003)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.2003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_romulanScoutShip` ([image](https://www.stnewhorizons.org/pictures/romulanScoutShip.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Unwilling to be deceived by the ship claiming to be trapped in the Delta Quadrant, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] ordered the \[Root.GetFleetName\] to maintain passive observation of the vessel and the wormhole.

After several days, the stabilizing effect of the polarised verteron beam had worn off and shortly after the wormhole dissipated in a flash of neutrinos.

The increasingly desperate pleas of the vessel on the other side of the wormhole proved uncomfortable listening, but fortunately an analysis of the vessel's comms modulation techniques has proven of interest to scientists on \[Root.Owner.Capital.GetName\].

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_distress_call_event.2003.a`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research
- ***Behind the scenes:***
  - Destroy Ambient Object: Event Target:EyeOfTheNeedleWormhole

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`) - via option 2 "Passively study the signal source."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2003.md) (`STH_distress_call_event.2003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
