# STH_hero_leader_confed.1

- **Type:** Event
- **ID:** `STH_hero_leader_confed.1`
- **Listed in:** [Events > STH_hero_leader_confed](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader-confed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_confed&selectedEvent=STH_hero_leader_confed.1](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader_confed&selectedEvent=STH_hero_leader_confed.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader_confed` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_leader_confed_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"confederacy_of_earth"* is set OR Country flag *"terra_prime"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_hero_leader_confed.10](https://www.stnewhorizons.org/ai/events/STH_hero_leader_confed.10.md) after 180 days (random delay up to 170 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_hero_leader_confed.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_confed.10.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_hero_leader_confed.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_confed.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_leader_confed.1`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_confed.1.md) <- **this event**
- depth 1: [`STH_hero_leader_confed.10`](https://www.stnewhorizons.org/ai/events/STH_hero_leader_confed.10.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
