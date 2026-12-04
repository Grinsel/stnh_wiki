# STH_hero_ship_design.100

- **Type:** Event
- **ID:** `STH_hero_ship_design.100`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.100](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.100)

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
  - Country flag *"romulan_star_empire"* is set
- Ship size is **Scimitar** OR Ship size is **Battleship III** OR Ship size is **Warbird V**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Ship size is **Scimitar**
  - **None of the following:**
    - **The owner:**
      - Country flag *"scimitar_comissioned"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
    - **30:**
      - Trigger event [STH_hero_ship_design.101](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.101.md) after 1 days
- **If the following is true:**
  - Ship size is **Battleship III**
- **Then do:**
  - **Randomly choose one of:**
    - **60:**
    - **10:**
      - Trigger event [STH_hero_ship_design.102](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.102.md) after 1 days
    - **10:**
      - Trigger event [STH_hero_ship_design.103](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.103.md) after 1 days
    - **10:**
      - Trigger event [STH_hero_ship_design.105](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.105.md) after 1 days
- **If the following is true:**
  - Ship size is **Warbird V**
- **Then do:**
  - **Randomly choose one of:**
    - **60:**
    - **40:**
      - Trigger event [STH_hero_ship_design.104](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.104.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`

## Triggers (5)

Events this event fires:

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.101.md) (`STH_hero_ship_design.101`) - from the event's own effects (not a specific option)
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.102.md) (`STH_hero_ship_design.102`) - from the event's own effects (not a specific option)
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.103.md) (`STH_hero_ship_design.103`) - from the event's own effects (not a specific option)
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.104.md) (`STH_hero_ship_design.104`) - from the event's own effects (not a specific option)
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.105.md) (`STH_hero_ship_design.105`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_hero_ship_design.100`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship_design.100`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.100.md) <- **this event**
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.101.md) (`STH_hero_ship_design.101`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.102.md) (`STH_hero_ship_design.102`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.103.md) (`STH_hero_ship_design.103`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.104.md) (`STH_hero_ship_design.104`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.105.md) (`STH_hero_ship_design.105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
