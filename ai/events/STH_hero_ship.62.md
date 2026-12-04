# STH_hero_ship.62

- **Type:** Event
- **ID:** `STH_hero_ship.62`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.62](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.62)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"terra_prime"* is set OR Country flag *"confederacy_of_earth"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Ship flag *"legend_ship"* is set
  - Ship flag *"hero_ship_enterprise"* is set
  - Ship flag *"tmp_refit_planned"* is set
- **Then do:**
  - Trigger event [STH_hero_ship.63](https://www.stnewhorizons.org/ai/events/STH_hero_ship.63.md)
- **Otherwise:**
  - **The owner:**
    - End event chain: *"tos_refit_event_chain"*
  - Trigger event [STH_hero_ship.67](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md)

## Triggers (2)

Events this event fires:

- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.63.md) (`STH_hero_ship.63`) - from the event's own effects (not a specific option)
- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md) (`STH_hero_ship.67`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md) <- **this event**
- depth 1: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.63.md) (`STH_hero_ship.63`)
- depth 1: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md) (`STH_hero_ship.67`)
- depth 2: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `tos_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_starfleetTMPEra`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (3):** [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`), [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`), [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md) (`STH_hero_ship.67`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
