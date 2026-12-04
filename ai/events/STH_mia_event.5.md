# Repair ship arrives at \[TH_mia_fleet_1.GetName\]

- **Type:** Event
- **ID:** `STH_mia_event.5`
- **Listed in:** [Events > STH_mia_event](https://www.stnewhorizons.org/ai/events/groups/sth-mia-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mia_event` (faction: generic, category: misc, 6 events)
- **Title:** Repair ship arrives at \[TH_mia_fleet_1.GetName\] (text key `STH_mia_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_shipTug` ([image](https://www.stnewhorizons.org/pictures/shipTug.webp))
- **Source file:** `STH_missing_in_action_events.txt`

## Description

The ship \[This.GetName\] has arrived at \[STH_mia_fleet_1.GetName\] and the necessary repairs to the fleet are currently underway.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_mia_event.5.a`

### Effects

- **The owner:**
  - Trigger event [STH_mia_event.6](https://www.stnewhorizons.org/ai/events/STH_mia_event.6.md) after 30 days

### Triggers events

- [\[STH_mia_fleet_1.GetName\] repaired](https://www.stnewhorizons.org/ai/events/STH_mia_event.6.md) (`STH_mia_event.6`)

## Triggered By (1)

Events that fire this event:

- [A repair ship is sent to aid the mia fleet](https://www.stnewhorizons.org/ai/events/STH_mia_event.4.md) (`STH_mia_event.4`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [\[STH_mia_fleet_1.GetName\] repaired](https://www.stnewhorizons.org/ai/events/STH_mia_event.6.md) (`STH_mia_event.6`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A repair ship is sent to aid the mia fleet](https://www.stnewhorizons.org/ai/events/STH_mia_event.4.md) (`STH_mia_event.4`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A repair ship is sent to aid the mia fleet](https://www.stnewhorizons.org/ai/events/STH_mia_event.4.md) (`STH_mia_event.4`)
- depth 1: [Repair ship arrives at \[TH_mia_fleet_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_mia_event.5.md) (`STH_mia_event.5`) <- **this event**
- depth 2: [\[STH_mia_fleet_1.GetName\] repaired](https://www.stnewhorizons.org/ai/events/STH_mia_event.6.md) (`STH_mia_event.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
