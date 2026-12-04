# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.4003`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.4003](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.4003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.4003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

With the pirates defeated we can now hail the freighter, which appears to have been completely destroyed in the attack, we can salvage a number of materials from the wreckage but not a lot else remains

## Options (1)

1. OK.

## Option 1 of 1: OK.

Button text key: `STH_distress_call_event.4003.a`

### Effects

- Small Plus Fixed Alloys Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_distress_call_event.4001`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_distress_call_event.4001`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_distress_call_event.4001`](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4001.md)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4002.md) (`STH_distress_call_event.4002`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.4003.md) (`STH_distress_call_event.4003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
