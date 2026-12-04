# STH_synthetics.26

- **Type:** Event
- **ID:** `STH_synthetics.26`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.26](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_synthetics.28](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) after 10 days (random delay up to 5 days)

## Triggered By (1)

Events that fire this event:

- [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`) - via option 1 "We must negotiate access to the Terix system.", option 2 "Hugh to the rescue!"

## Triggers (1)

Events this event fires:

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) (`STH_synthetics.28`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`)
- depth 1: [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md) <- **this event**
- depth 2: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) (`STH_synthetics.28`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
