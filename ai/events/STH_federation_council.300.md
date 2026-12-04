# STH_federation_council.300

- **Type:** Event
- **ID:** `STH_federation_council.300`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.300](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_council_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is Multiplayer: **no**
- Is an overlord

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_federation_council.301](https://www.stnewhorizons.org/ai/events/STH_federation_council.301.md) after 600 days (random delay up to 360 days)
  - **50:**

## Triggers (1)

Events this event fires:

- [Request for Aid](https://www.stnewhorizons.org/ai/events/STH_federation_council.301.md) (`STH_federation_council.301`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_council.300`](https://www.stnewhorizons.org/ai/events/STH_federation_council.300.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_council.300`](https://www.stnewhorizons.org/ai/events/STH_federation_council.300.md) <- **this event**
- depth 1: [Request for Aid](https://www.stnewhorizons.org/ai/events/STH_federation_council.301.md) (`STH_federation_council.301`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
