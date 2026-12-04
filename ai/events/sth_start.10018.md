# sth_start.10018

- **Type:** Event
- **ID:** `sth_start.10018`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10018](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10018)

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
- **Not:** Global flag *"sth_mp_naval_cap_penalty_configured"* is set
- Global flag *"sth_mp_naval_cap_penalty_prompt_active"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove global flag *"sth_mp_naval_cap_penalty_prompt_active"*
- Trigger event [sth_start.10017](https://www.stnewhorizons.org/ai/events/sth_start.10017.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`sth_start.10017`](https://www.stnewhorizons.org/ai/events/sth_start.10017.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`sth_start.10017`](https://www.stnewhorizons.org/ai/events/sth_start.10017.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`sth_start.10017`](https://www.stnewhorizons.org/ai/events/sth_start.10017.md)
- depth 4: [`sth_start.10018`](https://www.stnewhorizons.org/ai/events/sth_start.10018.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
