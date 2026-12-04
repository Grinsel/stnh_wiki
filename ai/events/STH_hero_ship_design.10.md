# Flagship Construction

- **Type:** Event
- **ID:** `STH_hero_ship_design.10`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.10](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** Flagship Construction (text key `STH_hero_ship_design.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nx01Refit2` ([image](https://www.stnewhorizons.org/pictures/nx01Refit2.webp))
- **Source file:** `STH_hero_ship_design.txt`

## Description (11 variants)

The event text has 11 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering.

## Description variant 2 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering.

## Description variant 3 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering. Our finest crews should serve aboard this flagship.

We should reassign our previous captain, and retire our previous flagship first, before beginning construction of the new vessel.

## Description variant 4 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering.

## Description variant 5 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering. Our finest crews should serve aboard this flagship.

We should reassign our previous captain, and retire our previous flagship first, before beginning construction of the new vessel.

## Description variant 6 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering.

## Description variant 7 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering. Our finest crews should serve aboard this flagship.

We should reassign our previous captain, and retire our previous flagship first, before beginning construction of the new vessel.

## Description variant 8 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering.

## Description variant 9 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering. Our finest crews should serve aboard this flagship.

We should reassign our previous captain, and retire our previous flagship first, before beginning construction of the new vessel.

## Description variant 10 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering.

## Description variant 11 of 11

A new long range exploration vessel is ready for construction, utilising experimental technology and enhanced engineering. Our finest crews should serve aboard this flagship.

We should reassign our previous captain, and retire our previous flagship first, before beginning construction of the new vessel.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Has Tng Era Mirror Scenario: **no**
- **Any one of:**
  - Last Increased Tech: The NX Project
  - Last Increased Tech: Advanced Cruiser Blueprints
  - Last Increased Tech: Third Generation Starship Technologies
  - Last Increased Tech: Exploration Cruiser Blueprints
  - Last Increased Tech: The Galaxy Project
  - Last Increased Tech: Streamlined Hull Design

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Last Increased Tech: The NX Project
  - **Not:** Country flag *"nx_hero_ship_design_added"* is set
- **Then do:**
  - **Create Ship Design:**
    - Design: NX Flagship
  - Add Ship Design: Last Created Design
  - Set country flag *"nx_hero_ship_design_added"*
- **If the following is true:**
  - Last Increased Tech: Advanced Cruiser Blueprints
- **Then do:**
  - Set country flag *"drydock_fed_hero_ship_nx"*
- **If the following is true:**
  - Last Increased Tech: The Grand Experiment
- **Then do:**
  - Set country flag *"drydock_fed_hero_ship_constitution"*
- **If the following is true:**
  - Last Increased Tech: Exploration Cruiser Blueprints
- **Then do:**
  - Set country flag *"drydock_fed_hero_ship_excelsior"*
- **If the following is true:**
  - Last Increased Tech: The Galaxy Project
- **Then do:**
  - Set country flag *"drydock_fed_hero_ship_ambassador"*
- **If the following is true:**
  - Last Increased Tech: Streamlined Hull Design
- **Then do:**
  - Set country flag *"drydock_fed_hero_ship_galaxy"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_hero_ship_design.10.a`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_ship_design.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_hero_ship_design.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship_design.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.1.md)
- depth 1: [Flagship Construction](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.10.md) (`STH_hero_ship_design.10`) <- **this event**

## Flags set by this event

`drydock_fed_hero_ship_ambassador`, `drydock_fed_hero_ship_constitution`, `drydock_fed_hero_ship_excelsior`, `drydock_fed_hero_ship_galaxy`, `drydock_fed_hero_ship_nx`, `nx_hero_ship_design_added`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
