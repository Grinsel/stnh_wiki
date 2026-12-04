# Shields hold

- **Type:** Event
- **ID:** `STH_components.2017`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2017](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2017)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Shields hold (text key `STH_components.2017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_component_events.txt`

## Description

It look like our enemy attempted to board \[sh_shields_hold.GetName\] in the \[From.GetName\] whilst in combat, thankful the Tactical officer was able to keep the shields in place and the intruders were unable to gain access to our ship.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **From:**
  - **Pick a random owned ship:**
    - **Where:**
      - Has active modifier **Shields have held**
    - Remember this as target *"sh_shields_hold"*

## Options (1)

1. Good Work.

## Option 1 of 1: Good Work.

Button text key: `STH_components.2017.a`

## Triggered By (1)

Events that fire this event:

- [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md)
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md)
- depth 2: [`STH_components.2002`](https://www.stnewhorizons.org/ai/events/STH_components.2002.md)
- depth 3: [Shields hold](https://www.stnewhorizons.org/ai/events/STH_components.2017.md) (`STH_components.2017`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
