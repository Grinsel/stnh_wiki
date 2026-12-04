# USS Enterprise Refit

- **Type:** Event
- **ID:** `STH_hero_ship.67`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.67](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.67)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** USS Enterprise Refit (text key `STH_hero_ship.67.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTMPEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTMPEra.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

Starfleet have designated the USS Enterprise for refit to test out the new technologies on offer. The vessel selected is not the Enterprise, the engineers request that only the USS Enterprise NCC-1701 approach \[upgrade_location.GetName\] to start the project.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"terra_prime"* is set OR Country flag *"confederacy_of_earth"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"upgrade_location"*

## Options (2)

1. Restart the Project.
2. Abandon the Project.

## Option 1 of 2: Restart the Project.

Button text key: `STH_hero_ship.67.a`

### Effects

- **The owner:**
  - **Begin event chain:**
    - Event Chain: Tos Refit Event Chain
- **Enable special project:**
  - Name: Enterprise Refit
  - Owner: Root.Owner
  - Location: Event Target:Upgrade Location

## Option 2 of 2: Abandon the Project.

Button text key: `STH_hero_ship.67.b`

### Effects

- **The owner:**
  - End event chain: *"tos_refit_event_chain"*

## Triggered By (1)

Events that fire this event:

- [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md)
- depth 1: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.63.md) (`STH_hero_ship.63`)
- depth 1: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md) (`STH_hero_ship.67`) <- **this event**
- depth 2: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `tos_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_starfleetTMPEra`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (3):** [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`), [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md), [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
