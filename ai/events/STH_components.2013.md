# We have captured a ship

- **Type:** Event
- **ID:** `STH_components.2013`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2013](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** We have captured a ship (text key `STH_components.2013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ship_captured` ([image](https://www.stnewhorizons.org/pictures/ship_captured.webp))
- **Source file:** `STH_component_events.txt`

## Description

Our boarding party has successfully managed to capture \[boarded_ship1.GetName\]. The soldiers gained access to the ship's command centre, incapacitated the command crew, and took over the vessel. It is now under our command.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"boarded_ship1"*

## Options (1)

1. Excellent work.

## Option 1 of 1: Excellent work.

Button text key: `STH_components.2013.a`

## Triggered By (1)

Events that fire this event:

- [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md)
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md)
- depth 2: [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md)
- depth 3: [We have captured a ship](https://www.stnewhorizons.org/ai/events/STH_components.2013.md) (`STH_components.2013`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
