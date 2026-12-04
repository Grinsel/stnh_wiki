# sth_perf_opt.7

- **Type:** Event
- **ID:** `sth_perf_opt.7`
- **Listed in:** [Events > sth_perf_opt](https://www.stnewhorizons.org/ai/events/groups/sth-perf-opt.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_perf_opt&selectedEvent=sth_perf_opt.7](https://www.stnewhorizons.org/events.html?namespace=sth_perf_opt&selectedEvent=sth_perf_opt.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_perf_opt` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance_throttle_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_perf_undine_scan_wrapper_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_perf_undine_scan_wrapper_cooldown"* (180 days)
- Trigger event [STH_performance.7](https://www.stnewhorizons.org/ai/events/STH_performance.7.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_performance.7`](https://www.stnewhorizons.org/ai/events/STH_performance.7.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_perf_opt.7`](https://www.stnewhorizons.org/ai/events/sth_perf_opt.7.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_perf_opt.7`](https://www.stnewhorizons.org/ai/events/sth_perf_opt.7.md) <- **this event**
- depth 1: [`STH_performance.7`](https://www.stnewhorizons.org/ai/events/STH_performance.7.md)

## Flags set by this event

`sth_perf_undine_scan_wrapper_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
