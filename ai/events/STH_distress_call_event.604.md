# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.604`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.604](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.604)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.604.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:distressLocation`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

While the freighter's meagre weaponry stood little chance against the \[FromFrom.GetSpeciesName\] pirates alone, together with the \[Root.GetFleetName\] the two vessels were able to disable the lead pirate ship creating an opening for the vessels to jump to warp.

Unfortunately, as the freighter activated its warp drive, damage sustained in the engagement triggered a failure in the vessel's antimatter storage units, destroying both itself and several pirate corvettes. The remaining pirates quickly scattered.

On arriving in the \[escapePlanet.Solar_System.GetName\] system \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] reported \[Root.Leader.GetHerHis\] failure to defend the \[Root.Owner.Capital.GetName\] Cargo Service vessel to command.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **Closest System:**
    - **Where:**
      - **Space Owner:**
        - Is the same as The root scope -> The owner
    - **Random System Planet:**
      - Remember this as target *"escapePlanet"*
  - **Set Location:**
    - **Target:** event_target:escapePlanet
    - +300 Distance
    - Direction: Out System
    - Angle:

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_distress_call_event.604.a`

### Effects

- **If the following is true:**
  - Has Hp Percentage: at least 0.75
- **Then do:**
  - +50 Reduce Hp Percent
- **Otherwise, if:**
  - Has Hp Percentage: at least 0.5
- **Then do:**
  - +25 Reduce Hp Percent
- **Otherwise, if:**
  - Has Hp Percentage: at least 0.25
- **Then do:**
  - +15 Reduce Hp Percent

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.600.md) (`STH_distress_call_event.600`) - via option 2 "Cover the freighter's retreat."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.600.md) (`STH_distress_call_event.600`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.600.md) (`STH_distress_call_event.600`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.601.md) (`STH_distress_call_event.601`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.602.md) (`STH_distress_call_event.602`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.603.md) (`STH_distress_call_event.603`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.604.md) (`STH_distress_call_event.604`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
