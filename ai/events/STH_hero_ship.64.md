# USS Enterprise Refit

- **Type:** Event
- **ID:** `STH_hero_ship.64`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.64](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.64)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** USS Enterprise Refit (text key `STH_hero_ship.64.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTMPEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTMPEra.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

As one of the first of the Constitution-class starships to undergo a major refit program the Enterprise's refit took many months of hard work and essentially a new vessel was built onto the bones of the old, replacing virtually every major system. These refits allowed USS Enterprise and her sister ships to continued to serve a prominent prominent role at the front line of Starfleet.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set OR Country flag *"terra_prime"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"tos_refit_event_chain"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"tmp_in_progess"* is set
  - Set Event Locked: **no**
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remember this as target *"enterpriseLeader"*
      - Unassign leader
  - Delete Fleet: This
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **no**
    - Is Boss: **no**
  - Name: USS Enterprise
  - **Effect:**
    - Transfer ownership to: The root scope -> The owner
    - **Create a new ship:**
      - Name: Enterprise NCC-1701
      - Design: Constitution-Class Refit
      - Graphical Culture: In Federation
    - **Set Location:**
      - **Target:** root.capital_scope
      - +100 Distance
      - +100 Angle
- **The newly created fleet:**
  - Assign leader: Target "enterpriseLeader"
- **The newly created ship:**
  - Set ship flag *"hero_ship_enterprise"*
  - Set ship flag *"legend_ship"*
  - Apply modifier **"TMP"**
  - Apply modifier **"Enterprise"**
  - Remember this as target *"tmp_enterprise"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.63.md) (`STH_hero_ship.63`) - via option 1 "Proceed with the upgrade."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md)
- depth 1: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.63.md) (`STH_hero_ship.63`)
- depth 1: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md) (`STH_hero_ship.67`)
- depth 2: [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.64.md) (`STH_hero_ship.64`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `tos_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_starfleetTMPEra`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (3):** [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`), [`STH_hero_ship.62`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.62.md), [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.67.md) (`STH_hero_ship.67`)

## Flags set by this event

`hero_ship_enterprise`, `legend_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
