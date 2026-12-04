# STH_borg.2002

- **Type:** Event
- **ID:** `STH_borg.2002`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.2002](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.2002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire
- Is Borg Empire: **yes**
- Sth Mirror Maps: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
    - **Not:** Has trait **The Borg King**
  - Change Leader Portrait: CharBorgKing
  - Lose trait: **The Borg Queen**
  - Gain trait: **Assimilated**
  - Gain trait: **The Borg King**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- depth 3: [`STH_MirrorUniverse_event.999`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.999.md)
- depth 4: [`STH_borg.2002`](https://www.stnewhorizons.org/ai/events/STH_borg.2002.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
