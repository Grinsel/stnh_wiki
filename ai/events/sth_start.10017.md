# sth_start.10017

- **Type:** Event
- **ID:** `sth_start.10017`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10017](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10017)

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

- Is Multiplayer: **yes**
- Is player-controlled
- **Not:** Global flag *"sth_mp_naval_cap_penalty_configured"* is set
- **Not:** Global flag *"sth_mp_naval_cap_penalty_prompt_active"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_mp_naval_cap_penalty_prompt_active"*
- **Every Playable Country:**
  - **Where:**
    - Is player-controlled
  - Trigger event [sth_start.10015](https://www.stnewhorizons.org/ai/events/sth_start.10015.md) after 1 days
- Trigger event [sth_start.10018](https://www.stnewhorizons.org/ai/events/sth_start.10018.md) after 30 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_press_begin`

## Triggered By (2)

Events that fire this event:

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 11 "I'm playing Multiplayer."
- [`sth_start.10018`](https://www.stnewhorizons.org/ai/events/sth_start.10018.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Multiplayer Naval Cap Setup](https://www.stnewhorizons.org/ai/events/sth_start.10015.md) (`sth_start.10015`) - from the event's own effects (not a specific option)
- [`sth_start.10018`](https://www.stnewhorizons.org/ai/events/sth_start.10018.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`sth_start.10017`](https://www.stnewhorizons.org/ai/events/sth_start.10017.md) <- **this event**

## Flags set by this event

`sth_mp_naval_cap_penalty_prompt_active`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
