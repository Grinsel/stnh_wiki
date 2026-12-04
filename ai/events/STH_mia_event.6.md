# \[STH_mia_fleet_1.GetName\] repaired

- **Type:** Event
- **ID:** `STH_mia_event.6`
- **Listed in:** [Events > STH_mia_event](https://www.stnewhorizons.org/ai/events/groups/sth-mia-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mia_event` (faction: generic, category: misc, 6 events)
- **Title:** \[STH_mia_fleet_1.GetName\] repaired (text key `STH_mia_event.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_shipTug` ([image](https://www.stnewhorizons.org/pictures/shipTug.webp))
- **Source file:** `STH_missing_in_action_events.txt`

## Description

The repairs to \[STH_mia_fleet_1.GetName\] are now complete, and both the fleet and the repair ship head home. Their estimated time of arrival is 90 days.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"STH_missing_in_action_fleet_1"* is set
  - +90 Set Mia Return Delay
  - Remove fleet flag *"STH_missing_in_action_fleet_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"STH_missing_in_action_rescue_1"* is set
  - +90 Set Mia Return Delay
  - Remove fleet flag *"STH_missing_in_action_rescue_1"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_mia_event.6.a`

### Effects

- Tiny Scaling Engineering Reward: **yes**
- Remove global flag *"STH_mia_event.1"*

## Triggered By (1)

Events that fire this event:

- [Repair ship arrives at \[TH_mia_fleet_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_mia_event.5.md) (`STH_mia_event.5`) - via option 1 "Understood."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A repair ship is sent to aid the mia fleet](https://www.stnewhorizons.org/ai/events/STH_mia_event.4.md) (`STH_mia_event.4`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A repair ship is sent to aid the mia fleet](https://www.stnewhorizons.org/ai/events/STH_mia_event.4.md) (`STH_mia_event.4`)
- depth 1: [Repair ship arrives at \[TH_mia_fleet_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_mia_event.5.md) (`STH_mia_event.5`)
- depth 2: [\[STH_mia_fleet_1.GetName\] repaired](https://www.stnewhorizons.org/ai/events/STH_mia_event.6.md) (`STH_mia_event.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
