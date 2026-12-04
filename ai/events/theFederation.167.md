# theFederation.167

- **Type:** Event
- **ID:** `theFederation.167`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.167](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.167)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Neutral Zone**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country type is **Neutral Zone**
  - Trigger event [theFederation.168](https://www.stnewhorizons.org/ai/events/theFederation.168.md) after 7 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

## Triggers (1)

Events this event fires:

- [`theFederation.168`](https://www.stnewhorizons.org/ai/events/theFederation.168.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`theFederation.167`](https://www.stnewhorizons.org/ai/events/theFederation.167.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`theFederation.167`](https://www.stnewhorizons.org/ai/events/theFederation.167.md) <- **this event**
- depth 1: [`theFederation.168`](https://www.stnewhorizons.org/ai/events/theFederation.168.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
