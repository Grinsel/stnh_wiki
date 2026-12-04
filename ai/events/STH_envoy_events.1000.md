# STH_envoy_events.1000

- **Type:** Event
- **ID:** `STH_envoy_events.1000`
- **Listed in:** [Events > STH_envoy_events](https://www.stnewhorizons.org/ai/events/groups/sth-envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.1000](https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_envoy_events` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_envoy_flavour.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Has origin **Intrigue** OR Has origin **A Final Unity** OR Has origin **The Improbable Cause** OR Has Obsidian Order: OR Has Tal Shiar:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_envoy_events.1001](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1001.md) after 360 days (random delay up to 160 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_envoy_events.1001`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1001.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md) <- **this event**
- depth 1: [`STH_envoy_events.1001`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1001.md)
- depth 2: [Meddling Envoys](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1.md) (`STH_envoy_events.1`)
- depth 3: [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/STH_envoy_events.2.md) (`STH_envoy_events.2`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
