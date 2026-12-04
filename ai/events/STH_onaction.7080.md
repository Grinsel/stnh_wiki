# STH_onaction.7080

- **Type:** Event
- **ID:** `STH_onaction.7080`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7080](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7080)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_species_refresh_dirty"*
- Set global flag *"sth_graphical_culture_refresh_dirty"*
- Set global flag *"sth_pulse_520_dirty"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_created`
- `on_country_type_changed`

## Triggered By (1)

Events that fire this event:

- [`STH_tng.2`](https://www.stnewhorizons.org/ai/events/STH_tng.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tng.2`](https://www.stnewhorizons.org/ai/events/STH_tng.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tng.2`](https://www.stnewhorizons.org/ai/events/STH_tng.2.md)
- depth 1: [`STH_onaction.7080`](https://www.stnewhorizons.org/ai/events/STH_onaction.7080.md) <- **this event**

## Flags set by this event

`sth_graphical_culture_refresh_dirty`, `sth_pulse_520_dirty`, `sth_species_refresh_dirty`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
