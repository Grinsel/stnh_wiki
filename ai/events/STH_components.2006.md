# Ship Sabotaged!

- **Type:** Event
- **ID:** `STH_components.2006`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2006](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Ship Sabotaged! (text key `STH_components.2006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ship_defence_fed` ([image](https://www.stnewhorizons.org/pictures/starship_defence_fed.webp))
- **Source file:** `STH_component_events.txt`

## Description

The intruders have successfully sabotaged \[sabotaged_ship.GetName\] one of our ships in \[From.GetName\] by gaining access to key systems and damaging them with spacial charges before exiting the ship.

Our engineers believe it may be some time before we can get the ship fully operational once again.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"sabotaged_ship"*

## Options (1)

1. Bring the systems back online.

## Option 1 of 1: Bring the systems back online.

Button text key: `STH_components.2006.a`

## Triggered By (1)

Events that fire this event:

- [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md)
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md)
- depth 2: [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md)
- depth 3: [Ship Sabotaged!](https://www.stnewhorizons.org/ai/events/STH_components.2006.md) (`STH_components.2006`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
