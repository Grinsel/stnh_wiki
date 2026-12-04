# STH_terranempire_flavour.45

- **Type:** Event
- **ID:** `STH_terranempire_flavour.45`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.45](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_terranempire_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_emperorAssassination_cooldown"* is set
- Country flag *"terran_empire"* is set
- FROM exists
- **FROM:**
  - Is the ruler

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_terranempire_flavour.50](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (1)

Events this event fires:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md) <- **this event**
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.60.md) (`STH_terranempire_flavour.60`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.61.md) (`STH_terranempire_flavour.61`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.65.md) (`STH_terranempire_flavour.65`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.66.md) (`STH_terranempire_flavour.66`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.67.md) (`STH_terranempire_flavour.67`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.68.md) (`STH_terranempire_flavour.68`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.69.md) (`STH_terranempire_flavour.69`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.70.md) (`STH_terranempire_flavour.70`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.71.md) (`STH_terranempire_flavour.71`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.72.md) (`STH_terranempire_flavour.72`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.73.md) (`STH_terranempire_flavour.73`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.74.md) (`STH_terranempire_flavour.74`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.75.md) (`STH_terranempire_flavour.75`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.76.md) (`STH_terranempire_flavour.76`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.77.md) (`STH_terranempire_flavour.77`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.78.md) (`STH_terranempire_flavour.78`)
- depth 3: [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.86.md) (`STH_MirrorUniverse_event.86`)
- depth 3: [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md)
- depth 3: [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.88.md) (`STH_MirrorUniverse_event.88`)
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.20.md) (`STH_terranempire_flavour.20`)
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.21.md) (`STH_terranempire_flavour.21`)
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.22.md) (`STH_terranempire_flavour.22`)
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.23.md) (`STH_terranempire_flavour.23`)
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.24.md) (`STH_terranempire_flavour.24`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
