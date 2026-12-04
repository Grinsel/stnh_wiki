# STH_hero_ship.1

- **Type:** Event
- **ID:** `STH_hero_ship.1`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.1](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_hero_ship_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: at least 6
- Is an Earth story empire
- Country flag *"xindi_crisis_complete_loss"* is set OR Country flag *"xindi_crisis_complete_win"* is set
- **For any owned ship where:**
  - Ship flag *"nx_01"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nx_01"* is set
  - Trigger event [STH_hero_ship.2](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_hero_ship.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.1`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.1.md) <- **this event**
- depth 1: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.2.md) (`STH_hero_ship.2`)
- depth 2: [`STH_hero_ship.70`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.70.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
