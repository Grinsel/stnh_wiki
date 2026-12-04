# STH_MirrorUniverse_event.90

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.90`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.90](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_MirrorUniverse_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_MirrorUniverse_event.91](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md) after 3600 days (random delay up to 360 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Triggers (1)

Events this event fires:

- [`STH_MirrorUniverse_event.91`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md) <- **this event**
- depth 1: [`STH_MirrorUniverse_event.91`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md)
- depth 2: [`STH_MirrorUniverse_event.83`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.83.md)
- depth 3: [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.84.md) (`STH_MirrorUniverse_event.84`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
