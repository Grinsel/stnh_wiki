# STH_borg_crisis.229

- **Type:** Event
- **ID:** `STH_borg_crisis.229`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.229](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.229)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_crisis.txt`

## Trigger Conditions

The event can only fire if:

- Sth Alphabeta Maps: **yes**
- Country type is **Borg Event**
- Global flag *"borg_crisis"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - **Not:** Is In Combat:
  - Trigger event [STH_borg_crisis.230](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.230.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_borg_crisis.230`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.230.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg_crisis.229`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.229.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg_crisis.229`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.229.md) <- **this event**
- depth 1: [`STH_borg_crisis.230`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.230.md)
- depth 2: [Borg Cube](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.250.md) (`STH_borg_crisis.250`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
