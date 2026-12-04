# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.2005`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2005](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2005)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.2005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_romulanScoutShip` ([image](https://www.stnewhorizons.org/pictures/romulanScoutShip.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Attempts to create a two-way communication channel between the \[Root.GetFleetName\] and the vessel on the other side of the wormhole have proven disastrous. Subspace harmonic resonances triggered by the \[Root.GetFleetName\]'s communications array have counteracted the reinforcing effects of the polarised verteron beam.

The micro-wormhole rapidly dissipated, finally disappearing in a flash of neutrinos.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_distress_call_event.2005.a`

### Effects

- ***Behind the scenes:***
  - Destroy Ambient Object: Event Target:EyeOfTheNeedleWormhole

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`) - via option 1 "Attempt to make contact."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2005.md) (`STH_distress_call_event.2005`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
