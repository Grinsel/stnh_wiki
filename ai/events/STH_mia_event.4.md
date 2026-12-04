# A repair ship is sent to aid the mia fleet

- **Type:** Event
- **ID:** `STH_mia_event.4`
- **Listed in:** [Events > STH_mia_event](https://www.stnewhorizons.org/ai/events/groups/sth-mia-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_mia_event` (faction: generic, category: misc, 6 events)
- **Title:** A repair ship is sent to aid the mia fleet (text key `STH_mia_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_shipTug` ([image](https://www.stnewhorizons.org/pictures/shipTug.webp))
- **Source file:** `STH_missing_in_action_events.txt`

## Description

The ship \[This.GetName\] with all the neccessary materials and expertice has been send to offer assistance to the severely damaged \[STH_mia_fleet_1.GetName\] and aid them in their repairs to get them home.

Note: The repair ship will also now be MIA for some time.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"STH_missing_in_action_rescue_1"*
- **The fleet:**
  - Set Mia: Mia Return Home
  - +180 Set Mia Return Delay
- **The source (3rd level):**
  - Remember this as target *"STH_mia_fleet_1"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_mia_event.4.a`

### Effects

- Trigger event [STH_mia_event.5](https://www.stnewhorizons.org/ai/events/STH_mia_event.5.md) after 100 days

### Triggers events

- [Repair ship arrives at \[TH_mia_fleet_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_mia_event.5.md) (`STH_mia_event.5`)

## Triggers (1)

Events this event fires:

- [Repair ship arrives at \[TH_mia_fleet_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_mia_event.5.md) (`STH_mia_event.5`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A repair ship is sent to aid the mia fleet](https://www.stnewhorizons.org/ai/events/STH_mia_event.4.md) (`STH_mia_event.4`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A repair ship is sent to aid the mia fleet](https://www.stnewhorizons.org/ai/events/STH_mia_event.4.md) (`STH_mia_event.4`) <- **this event**
- depth 1: [Repair ship arrives at \[TH_mia_fleet_1.GetName\]](https://www.stnewhorizons.org/ai/events/STH_mia_event.5.md) (`STH_mia_event.5`)
- depth 2: [\[STH_mia_fleet_1.GetName\] repaired](https://www.stnewhorizons.org/ai/events/STH_mia_event.6.md) (`STH_mia_event.6`)

## Flags set by this event

`STH_missing_in_action_rescue_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
