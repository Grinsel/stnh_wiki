# Ship Defended!

- **Type:** Event
- **ID:** `STH_components.2008`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2008](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Ship Defended! (text key `STH_components.2008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:sh_invaders_repelled`
- **Picture:** `sth_GFX_evt_ship_defence_fed` ([image](https://www.stnewhorizons.org/pictures/starship_defence_fed.webp))
- **Source file:** `STH_component_events.txt`

## Description

The intruders have successfully defeated on \[FromFrom.GetName\] our brave security forces were able to launch a counter attack and defend the ship from the boarding force.

This victory has significantly improved the morale of the crew providing them with an extra edge in battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"sh_invaders_repelled"*

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_components.2008.a`

## Triggered By (1)

Events that fire this event:

- [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md)
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md)
- depth 2: [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md)
- depth 3: [Ship Defended!](https://www.stnewhorizons.org/ai/events/STH_components.2008.md) (`STH_components.2008`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
