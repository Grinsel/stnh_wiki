# STH_abronath.203

- **Type:** Event
- **ID:** `STH_abronath.203`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.203](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_abronath_event.txt`

## Trigger Conditions

The event can only fire if:

- Has Relic: Middle Abronath Piece

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Playable Country:**
  - **Where:**
    - Country type is **Fail text**
    - Is independent
  - Trigger event [STH_abronath.204](https://www.stnewhorizons.org/ai/events/STH_abronath.204.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_country_destroyed`

## Triggers (1)

Events this event fires:

- [Scavengers from \[LastKilledCountryName\]](https://www.stnewhorizons.org/ai/events/STH_abronath.204.md) (`STH_abronath.204`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_abronath.203`](https://www.stnewhorizons.org/ai/events/STH_abronath.203.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_abronath.203`](https://www.stnewhorizons.org/ai/events/STH_abronath.203.md) <- **this event**
- depth 1: [Scavengers from \[LastKilledCountryName\]](https://www.stnewhorizons.org/ai/events/STH_abronath.204.md) (`STH_abronath.204`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
