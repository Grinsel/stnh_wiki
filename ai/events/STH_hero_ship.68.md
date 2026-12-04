# NX-01 Refit

- **Type:** Event
- **ID:** `STH_hero_ship.68`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.68](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.68)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** NX-01 Refit (text key `STH_hero_ship.68.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nx01Refit2` ([image](https://www.stnewhorizons.org/pictures/nx01Refit2.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

Starfleet have made the decision that the NX-01 Enterprise is the ideal candidate for refit to test out the new technologies on offer from the Columbia Class refit. The vessel selected is not the Enterprise, the engineers request that only the NX-01 approach \[upgrade_location.GetName\] to start the project.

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

## Options (3)

1. Restart the Project.
2. Abandon the Project.
3. Hold off on the upgrade.

## Option 1 of 3: Restart the Project.

Button text key: `STH_hero_ship.68.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Minerals: Amount: at least 750
  - Has Alloys: Amount: at least 350

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned ship where:**
    - Ship flag *"nx_01"* is set
    - Ship flag *"refit_planned"* is set

### Effects

- **The owner:**
  - Gain Minerals -750, Alloys -350
- **The owner:**
  - **Begin event chain:**
    - Event Chain: Nx01 Refit Event Chain
  - **Enable special project:**
    - Name: Enterprise Refit
    - Owner: Root.Owner
    - Location: Event Target:Upgrade Location

## Option 2 of 3: Abandon the Project.

Button text key: `STH_hero_ship.68.b`

### Effects

- **The owner:**
  - End event chain: *"nx01_refit_event_chain"*

## Option 3 of 3: Hold off on the upgrade.

Button text key: `STH_hero_ship.63.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned ship where:**
    - Ship flag *"nx_01"* is set
    - Ship flag *"refit_planned"* is set

### Effects

- Trigger event [STH_hero_ship.68](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) after 360 days

### Triggers events

- [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`)

## Triggered By (2)

Events that fire this event:

- [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md) - via its own effects (not a specific option)
- [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`) - via option 3 "Hold off on the upgrade."

## Triggers (1)

Events this event fires:

- [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md)
- depth 1: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) (`STH_hero_ship.5`)
- depth 1: [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`) <- **this event**
- depth 2: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `nx01_refit_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_nx01Refit1`
- **Source file:** `STH_hero_ship_event_chains.txt`
- **Other events referring to it (4):** [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`), [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md), [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`), [`STH_hero_ship.69`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.69.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
