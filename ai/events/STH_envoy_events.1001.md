# STH_envoy_events.1001

- **Type:** Event
- **ID:** `STH_envoy_events.1001`
- **Listed in:** [Events > STH_envoy_events](https://www.stnewhorizons.org/ai/events/groups/sth-envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.1001](https://www.stnewhorizons.org/events.html?namespace=STH_envoy_events&selectedEvent=STH_envoy_events.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_envoy_events` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_envoy_flavour.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **30:**
  - **70:**
    - Trigger event [STH_envoy_events.1](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1.md)

## Triggered By (1)

Events that fire this event:

- [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Meddling Envoys](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1.md) (`STH_envoy_events.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_envoy_events.1000`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1000.md)
- depth 1: [`STH_envoy_events.1001`](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1001.md) <- **this event**
- depth 2: [Meddling Envoys](https://www.stnewhorizons.org/ai/events/STH_envoy_events.1.md) (`STH_envoy_events.1`)
- depth 3: [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/STH_envoy_events.2.md) (`STH_envoy_events.2`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
