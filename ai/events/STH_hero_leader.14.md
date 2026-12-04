# STH_hero_leader.14

- **Type:** Event
- **ID:** `STH_hero_leader.14`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.14](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_leader_events.txt`

## Trigger Conditions

The event can only fire if:

- Sth Mirror Maps: **yes**
- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_hero_leader.15](https://www.stnewhorizons.org/ai/events/STH_hero_leader.15.md) after 180 days (random delay up to 170 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_hero_leader.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.15.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_hero_leader.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.14.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_leader.14`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.14.md) <- **this event**
- depth 1: [`STH_hero_leader.15`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.15.md)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.26.md) (`STH_hero_leader.26`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.27.md) (`STH_hero_leader.27`)
- depth 2: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_leader.28.md) (`STH_hero_leader.28`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
