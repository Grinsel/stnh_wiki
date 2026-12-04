# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.5012`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5012](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5012)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

Our investigation of New Baldarak has revealed nothing out of the ordinary. The satellite the colony used to communicate with their capital is still functional as far as we can tell.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"new_baldarak_revolutionary_front"*

## Options (1)

1. Open a channel to the planet.

## Option 1 of 1: Open a channel to the planet.

Button text key: `anomaly.5012.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.5013](https://www.stnewhorizons.org/ai/events/anomaly.5013.md)

### Triggers events

- [Revolutionary Front](https://www.stnewhorizons.org/ai/events/anomaly.5013.md) (`anomaly.5013`)

## Triggers (1)

Events this event fires:

- [Revolutionary Front](https://www.stnewhorizons.org/ai/events/anomaly.5013.md) (`anomaly.5013`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5012.md) (`anomaly.5012`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5012.md) (`anomaly.5012`) <- **this event**
- depth 1: [Revolutionary Front](https://www.stnewhorizons.org/ai/events/anomaly.5013.md) (`anomaly.5013`)
- depth 2: [Baldarak Responds](https://www.stnewhorizons.org/ai/events/anomaly.5014.md) (`anomaly.5014`)

## Flags set by this event

`new_baldarak_revolutionary_front`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
