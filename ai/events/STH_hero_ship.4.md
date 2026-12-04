# NX-01 Enterprise Refit

- **Type:** Event
- **ID:** `STH_hero_ship.4`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.4](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** NX-01 Enterprise Refit (text key `STH_hero_ship.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nx01Refit2` ([image](https://www.stnewhorizons.org/pictures/nx01Refit2.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

The Enterprise has entered orbit of \[Owner.Capital.GetName\]. While the refit will take several months and a great deal of resources, the Starfleet Corps of Engineers are keen to assure that the benefits outweigh the costs.

Requires 500 Minerals

Warning: The fleet containing Enterprise will not be able to leave orbit until refit is complete! It is recommended to remove all other ships from this fleet!

Dev Note: Ensure that the refit Enterprise is in place in the Fleet Management window as the only option for the Exploratory Starship before the event completes!

## Options (1)

1. Begin the refit.

## Option 1 of 1: Begin the refit.

Button text key: `STH_hero_ship.4.a`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - Set Event Locked: **yes**
  - Remove ship flag *"refit_planned"*
  - Set ship flag *"refit_in_progess"*
  - **The fleet:**
    - Set fleet flag *"refit_in_progess"*
  - **The owner:**
    - End event chain: *"nx01_refit_event_chain"*
    - Trigger event [STH_hero_ship.5](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) after 90 days

### Triggers events

- [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) (`STH_hero_ship.5`)

### Flags set

`refit_in_progess`

## Triggers (1)

Events this event fires:

- [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) (`STH_hero_ship.5`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md)
- depth 1: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) (`STH_hero_ship.5`)
- depth 1: [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`)
- depth 2: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `nx01_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_nx01Refit1`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (4):** [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`), [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md), [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`), [`STH_hero_ship.69`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.69.md)

## Flags set by this event

`refit_in_progess`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
