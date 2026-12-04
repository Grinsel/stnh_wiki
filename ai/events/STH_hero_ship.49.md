# STH_hero_ship.49

- **Type:** Event
- **ID:** `STH_hero_ship.49`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.49](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.49)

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

- Country flag *"united_earth"* is set OR Country flag *"confederacy_of_earth"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_hero_ship.50](https://www.stnewhorizons.org/ai/events/STH_hero_ship.50.md) after 60 days (random delay up to 30 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Triggers (1)

Events this event fires:

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.50.md) (`STH_hero_ship.50`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md) <- **this event**
- depth 1: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.50.md) (`STH_hero_ship.50`)
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`)
- depth 3: [Getting from there to here](https://www.stnewhorizons.org/ai/events/STH_hero_ship.200.md) (`STH_hero_ship.200`)
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.52.md) (`STH_hero_ship.52`)
- depth 4: [`STH_hero_ship.201`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.201.md)
- depth 4: [`STH_hero_ship.202`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.202.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
