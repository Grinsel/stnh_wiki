# STH_hero_ship_design.200

- **Type:** Event
- **ID:** `STH_hero_ship_design.200`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.200](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.200)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_ship_design.txt`

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Country flag *"cardassian_union"* is set
- Ship size is **Cruiser**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Ship size is **Cruiser**
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
    - **30:**
      - Trigger event [STH_hero_ship_design.201](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.201.md) after 1 days
    - **30:**
      - Trigger event [STH_hero_ship_design.202](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.202.md) after 1 days
    - **30:**
      - Trigger event [STH_hero_ship_design.203](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.203.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`

## Triggers (3)

Events this event fires:

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.201.md) (`STH_hero_ship_design.201`) - from the event's own effects (not a specific option)
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.202.md) (`STH_hero_ship_design.202`) - from the event's own effects (not a specific option)
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.203.md) (`STH_hero_ship_design.203`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship_design.200`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship_design.200`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.200.md) <- **this event**
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.201.md) (`STH_hero_ship_design.201`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.202.md) (`STH_hero_ship_design.202`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.203.md) (`STH_hero_ship_design.203`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
