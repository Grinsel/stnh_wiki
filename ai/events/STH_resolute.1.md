# STH_resolute.1

- **Type:** Event
- **ID:** `STH_resolute.1`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.1](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_resolute_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is an Earth story empire
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 208
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 76

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_resolute.2](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) after 45 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md) <- **this event**
- depth 1: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`)
- depth 2: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.3.md) (`STH_resolute.3`)
- depth 2: [Failed to make a breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.4.md) (`STH_resolute.4`)
- depth 2: [Scientist has gone missing](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) (`STH_resolute.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
