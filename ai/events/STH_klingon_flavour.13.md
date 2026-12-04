# STH_klingon_flavour.13

- **Type:** Event
- **ID:** `STH_klingon_flavour.13`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.13](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_klingon_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Years passed: at least 142
- Global flag *"galactic_war_YES"* is set
- Country flag *"klingon_empire"* is set
- Country flag *"qonosSystemPraxisMined"* is set
- **Not:** Country flag *"qonosSystemPraxisDestroyed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_klingon_flavour.7](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.7.md) after 2 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.7.md) (`STH_klingon_flavour.7`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_flavour.13`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.13.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_flavour.13`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.13.md) <- **this event**
- depth 1: [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.7.md) (`STH_klingon_flavour.7`)
- depth 2: [Praxis Mining Operations](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.6.md) (`STH_klingon_flavour.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
