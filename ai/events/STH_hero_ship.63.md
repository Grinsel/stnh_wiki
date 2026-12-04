# USS Enterprise Refit

- **Type:** Event
- **ID:** `STH_hero_ship.63`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.63](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.63)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** USS Enterprise Refit (text key `STH_hero_ship.63.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

The Enterprise has entered orbit of \[Owner.Capital.GetName\]. While the refit will take several months and a great deal of resources, the Starfleet Corps of Engineers are keen to assure us the benefits outweigh the costs.

Requires 1500 Minerals

Warning: The fleet containing Enterprise will not be able to leave orbit until refit is complete! It is recommended to remove all other ships from this fleet!

## Options (1)

1. Proceed with the upgrade.

## Option 1 of 1: Proceed with the upgrade.

Button text key: `STH_hero_ship.63.a`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **yes**
  - Remove ship flag *"tmp_refit_planned"*
  - Set ship flag *"refit_in_progess"*
  - **The fleet:**
    - Set fleet flag *"tmp_in_progess"*
  - **The owner:**
    - Trigger event [STH_hero_ship.64](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) after 120 days

### Triggers events

- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`)

### Flags set

`refit_in_progess`, `tmp_in_progess`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md)
- depth 1: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.63.md) (`STH_hero_ship.63`) <- **this event**
- depth 1: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md) (`STH_hero_ship.67`)
- depth 2: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`)

## Flags set by this event

`refit_in_progess`, `tmp_in_progess`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
