# sth_start.10014

- **Type:** Event
- **ID:** `sth_start.10014`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10014](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10014)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Country flag *"sth_player_start_council_slots_unlocked"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_player_start_council_slots_unlocked"*
- +2 Unlock Council Slots
- **If the following is true:**
  - **Not:** Global flag *"sth_start_council_setup_queued"* is set
- **Then do:**
  - Set global flag *"sth_start_council_setup_queued"*
  - **For every country:**
    - **Where:**
      - Is All Countries And Primitives: **yes**
    - Trigger event [sth_start.12](https://www.stnewhorizons.org/ai/events/sth_start.12.md) after 1 days
    - Trigger event [sth_start.8](https://www.stnewhorizons.org/ai/events/sth_start.8.md) after 2 days
    - Trigger event [game_start.72](https://www.stnewhorizons.org/ai/events/game_start.72.md) after 3 days
    - Trigger event [game_start.73](https://www.stnewhorizons.org/ai/events/game_start.73.md) after 4 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [`game_start.72`](https://www.stnewhorizons.org/ai/events/game_start.72.md) - from the event's own effects (not a specific option)
- [`game_start.73`](https://www.stnewhorizons.org/ai/events/game_start.73.md) - from the event's own effects (not a specific option)
- [`sth_start.8`](https://www.stnewhorizons.org/ai/events/sth_start.8.md) - from the event's own effects (not a specific option)
- [`sth_start.12`](https://www.stnewhorizons.org/ai/events/sth_start.12.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md)
- depth 1: [`sth_start.10014`](https://www.stnewhorizons.org/ai/events/sth_start.10014.md) <- **this event**
- depth 2: [`game_start.72`](https://www.stnewhorizons.org/ai/events/game_start.72.md)
- depth 2: [`game_start.73`](https://www.stnewhorizons.org/ai/events/game_start.73.md)
- depth 2: [`sth_start.12`](https://www.stnewhorizons.org/ai/events/sth_start.12.md)
- depth 2: [`sth_start.8`](https://www.stnewhorizons.org/ai/events/sth_start.8.md)

## Flags set by this event

`sth_player_start_council_slots_unlocked`, `sth_start_council_setup_queued`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
