# The NX Project

- **Type:** Event
- **ID:** `STH_hero_ship.52`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.52](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** The NX Project (text key `STH_hero_ship.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nxBeta` ([image](https://www.stnewhorizons.org/pictures/nxBeta.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

The NX project has been allowed to proceed at a pace that satisfies both \[Root.Capital.GetName\] and Vulcan. All that remains now is for the fitting of the prototype vessel in orbit with the Warp V engine and defensive equipment.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"builtNX"* is set
  - Country flag *"xindi_crisis_started"* is set
  - **For any owned ship where:**
    - Ship flag *"nx_01"* is set

## Options (2)

1. Excellent.
2. Excellent.

## Option 1 of 2: Excellent.

Button text key: `STH_hero_ship.52.a`

### Shows if

The option is only shown if:

- Country flag *"united_earth"* is set

### Effects

- **Enable special project:**
  - Name: A New Enterprise
  - Owner: Root
  - Location: Root.Capital Scope

## Option 2 of 2: Excellent.

Button text key: `STH_hero_ship.52.a`

### Shows if

The option is only shown if:

- Country flag *"confederacy_of_earth"* is set

### Effects

- **Enable special project:**
  - Name: The World Razer
  - Owner: Root
  - Location: Root.Capital Scope

## Triggered By (1)

Events that fire this event:

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`) - via option 4 "Continue at current pace."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md)
- depth 1: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.50.md) (`STH_hero_ship.50`)
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`)
- depth 3: [Getting from there to here](https://www.stnewhorizons.org/ai/events/STH_hero_ship.200.md) (`STH_hero_ship.200`)
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.52.md) (`STH_hero_ship.52`) <- **this event**
- depth 4: [`STH_hero_ship.201`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.201.md)
- depth 4: [`STH_hero_ship.202`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.202.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
