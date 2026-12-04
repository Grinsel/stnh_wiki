# sth_iconian_crisis.27

- **Type:** Event
- **ID:** `sth_iconian_crisis.27`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.27](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_iconian_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 240
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 105
- Global flag *"iconian_investigation_wave_3"* is set
- Global flag *"iconian_investigation_next_stage"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"iconian_crisis_starting_country"* is set
  - Trigger event [sth_iconian_crisis.30](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md) after 10 days (random delay up to 5 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`)
- depth 1: [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)
- depth 2: [Concerning Activity at Iconian Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.32.md) (`sth_iconian_crisis.32`)
- depth 2: [Signal vanishes without a trace](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.18.md) (`sth_iconian_crisis.18`)
- depth 2: [An Iconian Site!](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.21.md) (`sth_iconian_crisis.21`)
- depth 2: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.26.md) (`sth_iconian_crisis.26`)
- depth 2: [`sth_iconian_crisis.27`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.27.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
