# USS Enterprise Refit

- **Type:** Event
- **ID:** `STH_hero_ship.61`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.61](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.61)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** USS Enterprise Refit (text key `STH_hero_ship.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTOSEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTOSEra.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

For years the Constitution Class ships have been the pride of Starfleet engineers, pioneered by the Enterprise on her five year missions. New technologies can give this class of ship a new lease on life.

If the Enterprise returns to \[Owner.Capital.GetName\], work on the upgrades can be begin immediately.

## Trigger Conditions

The event can only fire if:

- Ship flag *"hero_ship_enterprise"* is set
- Ship flag *"legend_ship"* is set
- **The owner:**
  - **Not:** Country flag *"enterprise_refit_utopia"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Begin event chain:**
    - Event Chain: Tos Refit Event Chain
- Set ship flag *"tmp_refit_planned"*
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"upgrade_location"*

## Options (2)

1. Understood.
2. Hold off on the upgrade.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

**Tooltip:** *Dev Note: Ensure that you send only the Enterprise in a fleet on its own to complete this project, all other ships will be deleted as part of the process.* (key `STH_hero_ship.61.a.tooltip`)

### Requires

The option can only be picked if:

- **The owner:**
  - Has Minerals: Amount: at least 3000
  - Has Alloys: Amount: at least 1500

### Effects

- **The owner:**
  - Gain Minerals -3000, Alloys -1500
- **Enable special project:**
  - Name: Enterprise Refit
  - Owner: Root.Owner
  - Location: Event Target:Upgrade Location
- Trigger event [STH_hero_ship.61](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) after 360 days
- **The owner:**
  - Set country flag *"enterprise_refit_utopia"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"hero_ship_enterprise"* is set
    - Set ship flag *"tmp_refit_planned"*

### Triggers events

- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`)

### Flags set

`enterprise_refit_utopia`, `tmp_refit_planned`

## Option 2 of 2: Hold off on the upgrade.

Button text key: `STH_hero_ship.63.b`

### Effects

- **The owner:**
  - Trigger event [STH_hero_ship.60](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) after 360 days

### Triggers events

- [`STH_hero_ship.60`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md)

## Triggered By (3)

Events that fire this event:

- [`STH_hero_ship.60`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) - via its own effects (not a specific option)
- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`) - via option 1 "Understood."
- [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`) - via option 2 "Refit the Enterprise."

## Triggers (2)

Events this event fires:

- [`STH_hero_ship.60`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) - from option 2
- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Enterprise-B](https://www.stnewhorizons.org/ai/events/STH_tng.50.md) (`STH_tng.50`)
- depth 5: [USS Enterprise NCC-1701-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.131.md) (`STH_shipyards.131`)
- depth 6: [Excelsior-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.130.md) (`STH_shipyards.130`)
- depth 7: [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`)
- depth 8: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `tos_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_starfleetTMPEra`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (3):** [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md), [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`), [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md) (`STH_hero_ship.67`)

## Flags set by this event

`enterprise_refit_utopia`, `tmp_refit_planned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
