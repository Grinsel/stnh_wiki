# STH_hero_ship_design.1

- **Type:** Event
- **ID:** `STH_hero_ship_design.1`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.1](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_design.txt`

## Trigger Conditions

The event can only fire if:

- Is Earth Or Ufp Story Empire: **yes**
- **Any one of:**
  - Last Increased Tech: The NX Project
  - Last Increased Tech: Advanced Cruiser Blueprints
  - Last Increased Tech: Third Generation Starship Technologies
  - Last Increased Tech: Exploration Cruiser Blueprints
  - Last Increased Tech: The Galaxy Project
  - Last Increased Tech: Streamlined Hull Design
  - Last Increased Tech: Future-Tech Starship Design

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is Any Starfleet Empire: **yes**
- **Then do:**
  - Trigger event [STH_hero_ship_design.10](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.10.md)

## Triggers (1)

Events this event fires:

- [Flagship Construction](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.10.md) (`STH_hero_ship_design.10`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_hero_ship_design.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship_design.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.1.md) <- **this event**
- depth 1: [Flagship Construction](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.10.md) (`STH_hero_ship_design.10`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
