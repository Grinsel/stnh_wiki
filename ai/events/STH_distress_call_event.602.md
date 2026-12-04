# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.602`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.602](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.602)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.602.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:distressLocation`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

The \[FromFrom.GetSpeciesName\] pirates were quick to judge their tactical superiority to the \[Root.GetFleetName\] even aided with the freighter's meagre weaponry. Focusing fire on the \[Root.GetFleetName\]'s warp core, the ship was destroyed as the primary antimatter storage units were breached.

Undefended, the freighter was boarded and captured. Last detected setting a course for the \[FromFrom.GetName\], the pirate fleet was lost soon after they began to mask their ion trails.

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_distress_call_event.602.a`

### Effects

- Destroy Ship: This

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.600.md) (`STH_distress_call_event.600`) - via option 1 "Defend the freighter."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.600.md) (`STH_distress_call_event.600`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.600.md) (`STH_distress_call_event.600`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.601.md) (`STH_distress_call_event.601`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.602.md) (`STH_distress_call_event.602`) <- **this event**
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.603.md) (`STH_distress_call_event.603`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.604.md) (`STH_distress_call_event.604`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
