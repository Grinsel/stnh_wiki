# NX-01 Enterprise Refit

- **Type:** Event
- **ID:** `STH_hero_ship.2`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.2](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** NX-01 Enterprise Refit (text key `STH_hero_ship.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nx01Refit1` ([image](https://www.stnewhorizons.org/pictures/nx01Refit1.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

For years engineers have worked on improvements to the NX-Class of starship, pioneered by the Enterprise.

These enhancements include components sourced from other Federation Member Worlds, with particularly large contributions from the \[member_world_1.GetSpeciesName\]. If the Enterprise returns to \[Owner.Capital.GetName\], work on the upgrades can be begin immediately.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set

## Description variant 2 of 2

For years engineers have worked on improvements to the NX-Class of starship, pioneered by the Enterprise.

If the Enterprise returns to \[Owner.Capital.GetName\], work on the upgrades can be begin immediately.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Country flag *"united_federation_of_planets"* is set

## Trigger Conditions

The event can only fire if:

- Ship flag *"nx_01"* is set
- **None of the following:**
  - **The owner:**
    - Country flag *"nx_refit_yes"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - Remember this as target *"upgrade_location"*
- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World**
  - Remember this as target *"member_world_1"*
- **The owner:**
  - **Begin event chain:**
    - Event Chain: Nx01 Refit Event Chain
- Set ship flag *"refit_planned"*

## Options (2)

1. Understood.
2. Delay the decision by a year.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Minerals: Amount: at least 750
  - Has Alloys: Amount: at least 350

### Effects

- **The owner:**
  - Gain Minerals -750, Alloys -350
  - Set country flag *"nx_refit_yes"*
- **Enable special project:**
  - Name: Enterprise Refit
  - Owner: Root.Owner
  - Location: Event Target:Upgrade Location

### Flags set

`nx_refit_yes`

## Option 2 of 2: Delay the decision by a year.

Button text key: `STH_hero_ship.2.a`

### Effects

- Trigger event [STH_hero_ship.2](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) after 360 days
- **The owner:**
  - End event chain: *"nx01_refit_event_chain"*
  - Set country flag *"nx_refit_yes"* (300 days)
- Remove ship flag *"refit_planned"*

### Triggers events

- [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`)

### Flags set

`nx_refit_yes`

## Triggered By (3)

Events that fire this event:

- [`STH_hero_ship.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.1.md) - via its own effects (not a specific option)
- [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`) - via option 2 "Delay the decision by a year."
- [`STH_hero_ship.70`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.70.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_hero_ship.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.1.md)
- depth 1: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`) <- **this event**
- depth 2: [`STH_hero_ship.70`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.70.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `nx01_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_nx01Refit1`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (4):** [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md), [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`), [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`), [`STH_hero_ship.69`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.69.md)

## Flags set by this event

`nx_refit_yes`, `refit_planned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
