# STH_federation_council.305

- **Type:** Event
- **ID:** `STH_federation_council.305`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.305](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.305)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_federation_council_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"pirate_band_convoy_ongoing"* is set
- **FromFromFrom:**
  - Fleet flag *"pirate_band_convoy_fleet"* is set
- **From:**
  - Country flag *"pirate_band_convoy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is player-controlled
  - Trigger event [STH_federation_council.302](https://www.stnewhorizons.org/ai/events/STH_federation_council.302.md)
- Remove global flag *"pirate_band_convoy_ongoing"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Resource Convoy Arrives](https://www.stnewhorizons.org/ai/events/STH_federation_council.302.md) (`STH_federation_council.302`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_council.305`](https://www.stnewhorizons.org/ai/events/STH_federation_council.305.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_council.305`](https://www.stnewhorizons.org/ai/events/STH_federation_council.305.md) <- **this event**
- depth 1: [Resource Convoy Arrives](https://www.stnewhorizons.org/ai/events/STH_federation_council.302.md) (`STH_federation_council.302`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
