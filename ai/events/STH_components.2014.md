# Ship has been captured

- **Type:** Event
- **ID:** `STH_components.2014`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2014](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2014)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Ship has been captured (text key `STH_components.2014.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ship_captured` ([image](https://www.stnewhorizons.org/pictures/ship_captured.webp))
- **Source file:** `STH_component_events.txt`

## Description

Disastrous news! Enemy boarding parties have captured \[boarded_ship1.GetName\]. Unable to call on reinforcements from the fleet, the vessel was overwhelmed and the crew is presumed dead.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"boarded_ship1"*

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_components.2014.a`

## Triggered By (1)

Events that fire this event:

- [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md)
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md)
- depth 2: [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md)
- depth 3: [Ship has been captured](https://www.stnewhorizons.org/ai/events/STH_components.2014.md) (`STH_components.2014`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
