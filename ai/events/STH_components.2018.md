# Enemies Shields Hold

- **Type:** Event
- **ID:** `STH_components.2018`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2018](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Enemies Shields Hold (text key `STH_components.2018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_component_events.txt`

## Description

It look like our attempts to board \[sh_shields_hold.GetName\] by the \[From.GetName\] forces were unsuccessful as we were unable to penetrate their shields. We must defeat them in regular combat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source -> The owner:**
  - **Pick a random owned ship:**
    - **Where:**
      - Has active modifier **Shields have held**
    - Remember this as target *"sh_shields_hold"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md)
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md)
- depth 2: [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md)
- depth 3: [Enemies Shields Hold](https://www.stnewhorizons.org/ai/events/STH_components.2018.md) (`STH_components.2018`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
